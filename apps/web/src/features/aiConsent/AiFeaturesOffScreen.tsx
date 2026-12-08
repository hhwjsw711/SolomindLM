import { useState } from "react";
import { Link } from "react-router-dom";
import { DeleteAccountDialog } from "@/features/auth/components/DeleteAccountDialog";
import { useAuth } from "@/features/auth/useAuth";
import { Button } from "@/shared/components/ui/button";
import { useServiceErrorToast } from "@/shared/hooks/useServiceErrorToast";
import { useI18n } from "@/shared/i18n/useI18n";

interface AiFeaturesOffScreenProps {
  /** Show the consent screen again. */
  onReview: () => void;
}

/** Shown in the mobile shell after "Not now" or Turn off: the app stays locked until the user allows. */
export function AiFeaturesOffScreen({ onReview }: AiFeaturesOffScreenProps) {
  const { t } = useI18n();
  const { signOut } = useAuth();
  const { showError } = useServiceErrorToast();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      // signOut navigates to /sign-in, which unmounts this screen.
      await signOut();
    } catch (err) {
      setSigningOut(false);
      showError(err);
    }
  };

  return (
    <main className="flex min-h-dvh w-full justify-center bg-background px-4 py-8">
      <div className="flex w-full max-w-md flex-col justify-center gap-6">
        <div className="flex flex-col gap-3 text-center">
          <h1 className="font-display text-2xl text-foreground">{t("aiConsent.off.title")}</h1>
          <p className="text-muted-foreground">{t("aiConsent.off.description")}</p>
        </div>
        <div className="flex flex-col gap-2">
          <Button size="lg" onClick={onReview} disabled={signingOut}>
            {t("aiConsent.off.reviewAndAllow")}
          </Button>
          <Button size="lg" variant="secondary" onClick={handleSignOut} disabled={signingOut}>
            {t("aiConsent.off.signOut")}
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/privacy">{t("aiConsent.off.privacyPolicy")}</Link>
          </Button>
          <Button
            variant="ghost-destructive"
            size="sm"
            onClick={() => setDeleteOpen(true)}
            disabled={signingOut}
          >
            {t("aiConsent.off.deleteAccount")}
          </Button>
        </div>
      </div>
      {deleteOpen ? <DeleteAccountDialog open onOpenChange={setDeleteOpen} /> : null}
    </main>
  );
}
