import { api } from "@convex/_generated/api";
import { useAuthActions } from "@convex-dev/auth/react";
import { useQuery } from "convex/react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import { requestNativePasswordSignIn } from "@/features/auth/nativeShellAuth";
import { useAuth } from "@/features/auth/useAuth";
import { getConvexAuthUserMessage } from "@/features/auth/utils/authErrorMessage";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Field, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/shared/components/ui/input-group";
import { Separator } from "@/shared/components/ui/separator";
import { Spinner } from "@/shared/components/ui/spinner";
import { useI18n } from "@/shared/i18n/useI18n";
import { cn } from "@/shared/utils/cn";
import { isNativeShell } from "@/utils/platformDetection";
import { AppleIcon } from "./AppleIcon";
import { GoogleIcon } from "./GoogleIcon";

export type AuthFormInitialMode = "signIn" | "signUp";

type AuthStep =
  | "signIn"
  | "signUp"
  | { kind: "emailVerification"; email: string }
  | "forgot"
  | { kind: "resetVerification"; email: string };

interface AuthFormPanelProps {
  authError?: string;
  onAuthenticated: () => void;
  initialMode?: AuthFormInitialMode;
  /** Merged onto the root wrapper around the card (layout only, e.g. margin or width). */
  className?: string;
  /** `"none"` renders without the card when a parent (e.g. the auth dialog) provides the surface. */
  chrome?: "card" | "none";
}

type AuthFormPanelContentProps = AuthFormPanelProps & {
  /** Resolves true when the user is fully signed in, false when another step is needed (e.g. email verification). */
  signInPassword: (formData: FormData) => Promise<boolean>;
};

function PasswordField(props: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  autoComplete: string;
  shown: boolean;
  onToggle: () => void;
  showLabel: string;
  hideLabel: string;
}) {
  return (
    <Field>
      <FieldLabel htmlFor={props.id} className="sr-only">
        {props.label}
      </FieldLabel>
      <InputGroup size="lg">
        <InputGroupInput
          size="lg"
          id={props.id}
          name={props.name}
          type={props.shown ? "text" : "password"}
          autoComplete={props.autoComplete}
          required
          placeholder={props.placeholder}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            onClick={props.onToggle}
            aria-label={props.shown ? props.hideLabel : props.showLabel}
          >
            {props.shown ? <EyeOff /> : <Eye />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

/** Spinner shows only for the password action; `disabled` also covers an in-flight OAuth sign-in. */
function SubmitButton(props: {
  loading: boolean;
  disabled: boolean;
  loadingLabel: string;
  label: string;
}) {
  return (
    <Button type="submit" className="w-full" disabled={props.disabled}>
      {props.loading ? <Spinner aria-hidden /> : null}
      {props.loading ? props.loadingLabel : props.label}
    </Button>
  );
}

function AuthFormPanelContent({
  authError,
  onAuthenticated,
  initialMode = "signIn",
  className,
  chrome = "card",
  signInPassword,
}: AuthFormPanelContentProps) {
  const id = useId();
  const { locale, t } = useI18n();
  const { signInWithGoogle, signInWithApple } = useAuth();
  // Sign in with Apple appears only once it's configured on the backend.
  const appleEnabled = useQuery(api.auth.getSignInOptions)?.apple ?? false;
  const [step, setStep] = useState<AuthStep>(initialMode);
  const [error, setError] = useState("");
  const [oauthLoading, setOauthLoading] = useState<"google" | "apple" | null>(null);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [showAuthPassword, setShowAuthPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  const handleOAuthSignIn = async (provider: "google" | "apple") => {
    try {
      setOauthLoading(provider);
      setError("");
      await (provider === "apple" ? signInWithApple() : signInWithGoogle());
      onAuthenticated();
    } catch (err) {
      setError(
        getConvexAuthUserMessage(
          err,
          provider === "apple" ? t("auth.error.appleFailed") : t("auth.error.googleFailed")
        )
      );
    } finally {
      setOauthLoading(null);
    }
  };

  const runPasswordSignIn = async (
    formData: FormData,
    onSuccess: (authenticated: boolean) => void
  ) => {
    const authenticated = await signInPassword(formData);
    onSuccess(authenticated);
  };

  const handleEmailPasswordSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setError("");
    setPasswordLoading(true);
    void runPasswordSignIn(formData, (authenticated) => {
      if (authenticated) {
        onAuthenticated();
        return;
      }
      setStep({
        kind: "emailVerification",
        email: formData.get("email") as string,
      });
    })
      .catch((err) => {
        setError(getConvexAuthUserMessage(err, t("auth.error.signInFailed")));
      })
      .finally(() => setPasswordLoading(false));
  };

  const handleEmailVerificationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setError("");
    setPasswordLoading(true);
    void runPasswordSignIn(formData, (authenticated) => {
      if (authenticated) onAuthenticated();
    })
      .catch((err) => {
        setError(getConvexAuthUserMessage(err, t("auth.error.verificationFailed")));
      })
      .finally(() => setPasswordLoading(false));
  };

  const handleForgotSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setError("");
    setPasswordLoading(true);
    void runPasswordSignIn(formData, (authenticated) => {
      if (authenticated) {
        onAuthenticated();
        return;
      }
      setStep({
        kind: "resetVerification",
        email: formData.get("email") as string,
      });
    })
      .catch((err) => {
        setError(getConvexAuthUserMessage(err, t("auth.error.sendResetFailed")));
      })
      .finally(() => setPasswordLoading(false));
  };

  const handleResetVerificationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setError("");
    setPasswordLoading(true);
    void runPasswordSignIn(formData, (authenticated) => {
      if (authenticated) onAuthenticated();
    })
      .catch((err) => {
        setError(getConvexAuthUserMessage(err, t("auth.error.resetFailed")));
      })
      .finally(() => setPasswordLoading(false));
  };

  const modalTitle = (() => {
    if (step === "forgot") return t("auth.title.forgot");
    if (typeof step === "object" && step.kind === "resetVerification")
      return t("auth.title.resetVerification");
    if (typeof step === "object" && step.kind === "emailVerification")
      return t("auth.title.emailVerification");
    if (step === "signUp") return t("auth.title.signUp");
    return t("auth.title.signIn");
  })();

  const disableAll = oauthLoading !== null || passwordLoading;

  const content = (
    <div className="flex flex-col gap-6">
      <h2 className="text-center font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {modalTitle}
      </h2>

      {error ? (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {step === "signIn" || step === "signUp" ? (
        <div className="flex flex-col gap-5">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => handleOAuthSignIn("google")}
            disabled={disableAll}
          >
            {oauthLoading === "google" ? (
              <Spinner aria-hidden />
            ) : (
              <GoogleIcon className="size-5" />
            )}
            {oauthLoading === "google" ? t("auth.connecting") : t("auth.continueGoogle")}
          </Button>
          {appleEnabled ? (
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => handleOAuthSignIn("apple")}
              disabled={disableAll}
            >
              {oauthLoading === "apple" ? (
                <Spinner aria-hidden />
              ) : (
                <AppleIcon className="size-5" />
              )}
              {oauthLoading === "apple" ? t("auth.connecting") : t("auth.continueApple")}
            </Button>
          ) : null}

          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="font-sans text-sm font-medium tracking-wide text-muted-foreground">
              {t("auth.orContinueEmail")}
            </span>
            <Separator className="flex-1" />
          </div>

          <form className="flex flex-col gap-3" onSubmit={handleEmailPasswordSubmit}>
            <Field>
              <FieldLabel htmlFor={`${id}-email`} className="sr-only">
                {t("auth.emailLabel")}
              </FieldLabel>
              <Input
                size="lg"
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder={t("auth.emailPlaceholder")}
              />
            </Field>
            <PasswordField
              id={`${id}-password`}
              name="password"
              label={t("auth.passwordLabel")}
              placeholder={t("auth.passwordPlaceholder")}
              autoComplete={step === "signUp" ? "new-password" : "current-password"}
              shown={showAuthPassword}
              onToggle={() => setShowAuthPassword((v) => !v)}
              showLabel={t("auth.showPassword")}
              hideLabel={t("auth.hidePassword")}
            />
            <input name="flow" type="hidden" value={step === "signUp" ? "signUp" : "signIn"} />
            <SubmitButton
              loading={passwordLoading}
              disabled={disableAll}
              loadingLabel={t("auth.pleaseWait")}
              label={
                step === "signUp" ? t("auth.createAccountButton") : t("auth.continueEmailButton")
              }
            />
          </form>

          <div className="flex flex-wrap items-center justify-center gap-x-4">
            {step === "signIn" ? (
              <>
                <Button
                  type="button"
                  variant="link"
                  onClick={() => {
                    setError("");
                    setStep("signUp");
                  }}
                >
                  {t("auth.createAnAccountLink")}
                </Button>
                <Button
                  type="button"
                  variant="link"
                  onClick={() => {
                    setError("");
                    setStep("forgot");
                  }}
                >
                  {t("auth.forgotPasswordLink")}
                </Button>
              </>
            ) : (
              <Button
                type="button"
                variant="link"
                onClick={() => {
                  setError("");
                  setStep("signIn");
                }}
              >
                {t("auth.alreadyHaveAccountLink")}
              </Button>
            )}
          </div>
        </div>
      ) : null}

      {typeof step === "object" && step.kind === "emailVerification" ? (
        <div className="flex flex-col gap-5">
          <p className="font-sans text-sm leading-relaxed text-muted-foreground">
            {t("auth.verificationSentPrefix")}{" "}
            <span className="font-medium text-foreground">{step.email}</span>
            {t("auth.verificationSentSuffix")}
          </p>
          <form className="flex flex-col gap-3" onSubmit={handleEmailVerificationSubmit}>
            <input name="email" type="hidden" value={step.email} />
            <input name="flow" type="hidden" value="email-verification" />
            <Field>
              <FieldLabel htmlFor={`${id}-code`} className="sr-only">
                {t("auth.verificationCode")}
              </FieldLabel>
              <Input
                size="lg"
                id={`${id}-code`}
                name="code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                placeholder={t("auth.verificationCode")}
              />
            </Field>
            <SubmitButton
              loading={passwordLoading}
              disabled={disableAll}
              loadingLabel={t("auth.verifying")}
              label={t("auth.verifyAndContinue")}
            />
          </form>
          <Button
            type="button"
            variant="link"
            className="self-center"
            onClick={() => {
              setError("");
              setStep("signIn");
            }}
          >
            {t("auth.backToSignIn")}
          </Button>
        </div>
      ) : null}

      {step === "forgot" ? (
        <div className="flex flex-col gap-5">
          <p className="font-sans text-sm leading-relaxed text-muted-foreground">
            {t("auth.forgotDescription")}
          </p>
          <form className="flex flex-col gap-3" onSubmit={handleForgotSubmit}>
            <Field>
              <FieldLabel htmlFor={`${id}-reset-email`} className="sr-only">
                {t("auth.emailLabel")}
              </FieldLabel>
              <Input
                size="lg"
                id={`${id}-reset-email`}
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder={t("auth.emailLabel")}
              />
            </Field>
            <input name="flow" type="hidden" value="reset" />
            <SubmitButton
              loading={passwordLoading}
              disabled={disableAll}
              loadingLabel={t("auth.sending")}
              label={t("auth.sendCode")}
            />
          </form>
          <Button
            type="button"
            variant="link"
            className="self-center"
            onClick={() => {
              setError("");
              setStep("signIn");
            }}
          >
            {t("auth.backToSignIn")}
          </Button>
        </div>
      ) : null}

      {typeof step === "object" && step.kind === "resetVerification" ? (
        <div className="flex flex-col gap-5">
          <p className="font-sans text-sm leading-relaxed text-muted-foreground">
            {t("auth.resetSentPrefix")}{" "}
            <span className="font-medium text-foreground">{step.email}</span>{" "}
            {t("auth.resetSentSuffix")}
          </p>
          <form className="flex flex-col gap-3" onSubmit={handleResetVerificationSubmit}>
            <input name="email" type="hidden" value={step.email} />
            <input name="flow" type="hidden" value="reset-verification" />
            <Field>
              <FieldLabel htmlFor={`${id}-reset-code`} className="sr-only">
                {t("auth.resetCode")}
              </FieldLabel>
              <Input
                size="lg"
                id={`${id}-reset-code`}
                name="code"
                type="text"
                inputMode="numeric"
                required
                placeholder={t("auth.resetCode")}
              />
            </Field>
            <PasswordField
              id={`${id}-new-password`}
              name="newPassword"
              label={t("auth.newPassword")}
              placeholder={t("auth.newPassword")}
              autoComplete="new-password"
              shown={showNewPassword}
              onToggle={() => setShowNewPassword((v) => !v)}
              showLabel={t("auth.showNewPassword")}
              hideLabel={t("auth.hideNewPassword")}
            />
            <SubmitButton
              loading={passwordLoading}
              disabled={disableAll}
              loadingLabel={t("auth.updating")}
              label={t("auth.updatePassword")}
            />
          </form>
          <Button
            type="button"
            variant="link"
            className="self-center"
            onClick={() => {
              setError("");
              setStep("forgot");
            }}
          >
            {t("auth.resendCode")}
          </Button>
        </div>
      ) : null}

      {step === "signIn" || step === "signUp" ? (
        <>
          <Separator />
          <p className="text-center font-sans text-sm text-muted-foreground">
            {t("auth.legalPrefix")}
            {locale === "zh-CN" ? "" : " "}
            <Link to="/terms" className="underline-offset-2 hover:text-foreground hover:underline">
              {t("auth.termsOfService")}
            </Link>
            {locale === "zh-CN" ? "" : " "}
            {t("auth.legalAnd")}
            {locale === "zh-CN" ? "" : " "}
            <Link
              to="/privacy"
              className="underline-offset-2 hover:text-foreground hover:underline"
            >
              {t("auth.privacyPolicy")}
            </Link>
            {locale === "zh-CN" ? "。" : "."}
          </p>
        </>
      ) : null}
    </div>
  );

  // The light pin lives on a wrapper: the Card inherits its tokens without a restyle class.
  return (
    <div className={cn("auth-form-light", className)}>
      {chrome === "none" ? (
        content
      ) : (
        <Card variant="elevated">
          <CardContent>{content}</CardContent>
        </Card>
      )}
    </div>
  );
}

function AuthFormPanelWithConvexAuth(props: AuthFormPanelProps) {
  const { signIn } = useAuthActions();
  return (
    <AuthFormPanelContent
      {...props}
      signInPassword={async (formData) => {
        const result = await signIn("password", formData);
        return result.signingIn;
      }}
    />
  );
}

/** Browser uses Convex Auth actions; native shell delegates password sign-in to the host WebView bridge. */
export function AuthFormPanel(props: AuthFormPanelProps) {
  if (isNativeShell()) {
    return (
      <AuthFormPanelContent
        {...props}
        signInPassword={async (formData) => {
          const params = Object.fromEntries(formData.entries()) as Record<string, string>;
          return requestNativePasswordSignIn(params);
        }}
      />
    );
  }
  return <AuthFormPanelWithConvexAuth {...props} />;
}
