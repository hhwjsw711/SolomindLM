import {
  FREE_FLASHCARD_CARD_COUNTS,
  FREE_FLASHCARD_DEFAULT_CARD_COUNT,
  FREE_FLASHCARD_MAX_WORDS,
  type FreeFlashcardCardCount,
  truncateToWords,
} from "@convex/_lib/freeToolBounds";
import { Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { AuthModal } from "@/features/auth/components/AuthModal";
import { useAuth } from "@/features/auth/useAuth";
import { Footer } from "@/features/landing/components/Footer";
import { Alert, AlertDescription, AlertTitle } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { Spinner } from "@/shared/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/shared/components/ui/toggle-group";
import { useToast } from "@/shared/contexts/useToast";
import { useI18n } from "@/shared/i18n/useI18n";
import { SEOMeta } from "@/shared/seo/SEOMeta";
import { isNativeShell } from "@/utils/platformDetection";
import { DeckPreview } from "../components/DeckPreview";
import { ExportBar } from "../components/ExportBar";
import { SourceInput, type SourceState } from "../components/SourceInput";
import { ToolArticle, ToolHeader } from "../components/ToolPageChrome";
import { useClaimPendingDeck } from "../hooks/useClaimPendingDeck";
import { useTurnstile } from "../hooks/useTurnstile";
import {
  type FreeDeck,
  type GenerateFreeDeckResult,
  generateFreeDeck,
} from "../lib/freeToolClient";
import { invalidTextMessage } from "../lib/invalidTextMessage";
import { savePendingDeck } from "../lib/pendingDeck";
import { isTurnstileChallengeFailure } from "../lib/turnstileErrors";
import { PDF_TO_FLASHCARDS_PAGE as PAGE } from "../toolPages";
import { localizeToolPage } from "../toolPagesZh";

type Status =
  | { kind: "idle" }
  | { kind: "generating" }
  | { kind: "done"; deck: FreeDeck; sourceText: string }
  | { kind: "error"; title: string; message: string; signup?: boolean };

const hoursUntil = (ms: number) => Math.max(1, Math.ceil(ms / 3_600_000));

function statusForResult(
  result: Exclude<GenerateFreeDeckResult, { kind: "ok" }>,
  t: ReturnType<typeof useI18n>["t"],
  locale: ReturnType<typeof useI18n>["locale"]
): Status {
  switch (result.kind) {
    case "captcha":
      return {
        kind: "error",
        title: t("tools.flashcards.error.captchaTitle"),
        message: t("tools.flashcards.error.captchaMessage"),
      };
    case "limited":
      return result.scope === "ip"
        ? {
            kind: "error",
            title: t("tools.flashcards.error.ipLimitTitle"),
            message: t("tools.flashcards.error.ipLimitMessage", {
              hours: hoursUntil(result.retryAfterMs),
            }),
            signup: true,
          }
        : {
            kind: "error",
            title: t("tools.flashcards.error.busyTitle"),
            message: t("tools.flashcards.error.busyMessage"),
            signup: true,
          };
    case "invalid":
      return { kind: "error", ...invalidTextMessage(result.error, locale) };
    default:
      return {
        kind: "error",
        title: t("tools.flashcards.error.genericTitle"),
        message: t("tools.flashcards.error.genericMessage"),
      };
  }
}

/** Saves a pending deck once signed in; remounted (new key) to retry for an already signed-in visitor. */
function PendingDeckClaimer({ onSettled }: { onSettled: () => void }) {
  useClaimPendingDeck(onSettled);
  return null;
}

export default function PdfToFlashcardsPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { locale, t } = useI18n();
  const localizedPage = localizeToolPage(PAGE, locale);
  const turnstileContainer = useRef<HTMLDivElement>(null);
  const { getToken } = useTurnstile(turnstileContainer);
  const [source, setSource] = useState<SourceState | null>(null);
  const [cardCount, setCardCount] = useState<FreeFlashcardCardCount>(
    FREE_FLASHCARD_DEFAULT_CARD_COUNT
  );
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [authOpen, setAuthOpen] = useState(false);
  const [claimRun, setClaimRun] = useState(0);
  const [claiming, setClaiming] = useState(false);
  const toast = useToast();

  if (isNativeShell()) {
    if (isLoading) return <div className="min-h-screen bg-background" />;
    return <Navigate to={isAuthenticated ? "/home" : "/sign-in"} replace />;
  }

  const generate = async () => {
    if (!source) return;
    const { text } = truncateToWords(source.text, FREE_FLASHCARD_MAX_WORDS);
    setStatus({ kind: "generating" });

    // Turnstile tokens are single-use; one rejected token gets one fresh retry.
    let result: GenerateFreeDeckResult | undefined;
    for (let attempt = 0; attempt < 2; attempt++) {
      let turnstileToken: string;
      try {
        turnstileToken = await getToken();
      } catch (error) {
        setStatus(
          isTurnstileChallengeFailure(error)
            ? {
                kind: "error",
                title: t("tools.flashcards.securityTitle"),
                message: t("tools.flashcards.securityMessage"),
              }
            : {
                kind: "error",
                title: t("tools.flashcards.verifyTitle"),
                message: t("tools.flashcards.verifyMessage"),
              }
        );
        return;
      }
      result = await generateFreeDeck({ text, cardCount, turnstileToken });
      if (result.kind !== "captcha") break;
    }

    if (result?.kind === "ok") {
      setStatus({ kind: "done", deck: result.deck, sourceText: text });
    } else {
      setStatus(statusForResult(result ?? { kind: "captcha" }, t, locale));
    }
  };

  const saveDeck = () => {
    if (status.kind !== "done" || claiming) return;
    const saved = savePendingDeck({
      title: status.deck.title,
      sourceText: status.sourceText,
      cards: status.deck.cards,
    });
    if (!saved) {
      toast.error(t("tools.flashcards.saveFailedToast"));
      return;
    }
    if (isAuthenticated) {
      setClaiming(true);
      setClaimRun((run) => run + 1);
    } else {
      setAuthOpen(true);
    }
  };

  return (
    <>
      <SEOMeta
        pagePath={localizedPage.path}
        title={localizedPage.title}
        description={localizedPage.description}
        keywords={localizedPage.keywords}
      />
      <PendingDeckClaimer key={claimRun} onSettled={() => setClaiming(false)} />
      <div className="min-h-screen landing-grid-pattern">
        <ToolHeader isAuthenticated={isAuthenticated} onSignIn={() => setAuthOpen(true)} />

        <main className="px-4 pb-20 sm:px-6">
          <section className="mx-auto max-w-3xl space-y-4 pt-14 text-center md:pt-20">
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              {locale === "en" ? PAGE.h1 : t("tools.flashcards.h1")}
            </h1>
            <p className="text-lg text-muted-foreground">
              {locale === "en" ? PAGE.intro : t("tools.flashcards.intro")}
            </p>
          </section>

          <section className="mx-auto mt-10 max-w-3xl space-y-6 rounded-2xl bg-card p-5 shadow-xs ring-1 ring-hairline sm:p-8">
            <SourceInput onChange={setSource} />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  {t("tools.flashcards.cardsLabel")}
                </span>
                <ToggleGroup
                  type="single"
                  variant="outline"
                  value={String(cardCount)}
                  onValueChange={(value) =>
                    value && setCardCount(Number(value) as FreeFlashcardCardCount)
                  }
                  aria-label={t("tools.flashcards.cardsAria")}
                >
                  {FREE_FLASHCARD_CARD_COUNTS.map((count) => (
                    <ToggleGroupItem key={count} value={String(count)}>
                      {count}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
              <Button
                size="lg"
                disabled={!source || status.kind === "generating"}
                onClick={generate}
              >
                {status.kind === "generating" ? <Spinner /> : <Sparkles />}
                {status.kind === "generating"
                  ? t("tools.flashcards.generating")
                  : t("tools.flashcards.generate")}
              </Button>
            </div>
            {/* Stays empty unless Cloudflare needs the visitor to interact. */}
            <div ref={turnstileContainer} className="empty:hidden" />
            {status.kind === "error" ? (
              <Alert variant="warning">
                <AlertTitle>{status.title}</AlertTitle>
                <AlertDescription>
                  <p>{status.message}</p>
                  {status.signup ? (
                    <Button
                      variant="link"
                      size="xs"
                      className="-ml-2.5"
                      onClick={() => setAuthOpen(true)}
                    >
                      {t("tools.flashcards.createFreeAccount")}
                    </Button>
                  ) : null}
                </AlertDescription>
              </Alert>
            ) : null}
          </section>

          {status.kind === "done" ? (
            <section className="mx-auto mt-10 max-w-3xl space-y-6" aria-labelledby="deck-heading">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 id="deck-heading" className="font-display text-2xl font-bold text-foreground">
                    {status.deck.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {t("tools.flashcards.cardsReviewMeta", { count: status.deck.cards.length })}
                  </p>
                </div>
                <ExportBar deck={status.deck} />
              </div>
              <DeckPreview cards={status.deck.cards} />
              <div className="rounded-2xl bg-card p-6 text-center shadow-xs ring-1 ring-hairline">
                <p className="font-display text-lg text-foreground">
                  {t("tools.flashcards.keepHeading")}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("tools.flashcards.keepBody")}
                </p>
                <Button variant="secondary" className="mt-4" disabled={claiming} onClick={saveDeck}>
                  {t("tools.flashcards.saveCta")}
                </Button>
              </div>
            </section>
          ) : null}

          <ToolArticle page={localizedPage} />
        </main>
        <Footer />
      </div>
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthenticated={() => setAuthOpen(false)}
      />
    </>
  );
}
