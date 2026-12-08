import { ArrowUp, Monitor, Search, Square } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Spinner } from "@/shared/components/ui/spinner";
import { useI18n } from "@/shared/i18n/useI18n";
import type { ChatComposerMode } from "./constants";

/** "(Enter)" in these titles is an e2e hook (`button[title*="(Enter)"]`). */
type SendButtonProps = {
  mode: ChatComposerMode;
  /** The draft has non-whitespace text. */
  hasText: boolean;
  isStreaming: boolean;
  /** Input is busy (sending or blocked); shows a spinner. */
  disabled: boolean;
  /** Generation is running in another tab or device, so this one can't stop it. */
  waitingOnRemoteGeneration?: boolean;
  /** Sending is unavailable for another reason (e.g. no notebook), without a spinner. */
  blocked?: boolean;
  onSend: () => void;
  onStop?: () => void;
};

/**
 * Composer submit control: send (per-mode icon and label), stop while streaming, or a remote-generation
 * notice. Its `title` doubles as the accessible name and the hover hint.
 */
export function SendButton({
  mode,
  hasText,
  isStreaming,
  disabled,
  waitingOnRemoteGeneration = false,
  blocked = false,
  onSend,
  onStop,
}: SendButtonProps) {
  const { t } = useI18n();
  if (isStreaming) {
    return (
      <Button
        type="button"
        variant="destructive"
        size="icon-md"
        title={t("chat.send.stop")}
        aria-label={t("chat.send.stop")}
        onClick={onStop}
      >
        <Square className="fill-current" aria-hidden />
      </Button>
    );
  }

  const sendDisabled = !hasText || disabled || blocked;

  if (waitingOnRemoteGeneration) {
    return (
      <Button
        type="button"
        variant="outline"
        size="icon-md"
        disabled={sendDisabled}
        title={t("chat.send.remoteGenerating")}
        aria-label={t("chat.send.remoteGenerating")}
        onClick={onSend}
      >
        <Monitor className="size-5 animate-pulse" aria-hidden />
      </Button>
    );
  }

  const label = hasText ? t(`chat.send.${mode}`) : t("chat.send.typeMessage");
  const Icon = mode === "chat" ? ArrowUp : Search;
  return (
    <Button
      type="button"
      size="icon-md"
      disabled={sendDisabled}
      title={label}
      aria-label={label}
      onClick={onSend}
    >
      {disabled ? (
        <Spinner aria-hidden className="size-5" />
      ) : (
        <Icon className="size-5" aria-hidden />
      )}
    </Button>
  );
}
