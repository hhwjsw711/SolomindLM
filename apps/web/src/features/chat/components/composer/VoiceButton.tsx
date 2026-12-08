import { Mic } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Spinner } from "@/shared/components/ui/spinner";
import { useI18n } from "@/shared/i18n/useI18n";
import type { ChatVoiceState } from "../../hooks/useChatVoiceTranscription";
import { ControlTooltip } from "../ControlTooltip";

type VoiceButtonProps = {
  /** From `useChatVoiceTranscription`. */
  voiceState: ChatVoiceState;
  /** Elapsed recording time, e.g. "0:07". */
  formatElapsed: string;
  toggleRecording: () => Promise<void>;
  disabled?: boolean;
};

/** Dictation toggle. While recording it shows a live dot and the elapsed time beside the mic. */
export function VoiceButton({
  voiceState,
  formatElapsed,
  toggleRecording,
  disabled = false,
}: VoiceButtonProps) {
  const { t } = useI18n();
  const recording = voiceState === "recording";
  const transcribing = voiceState === "transcribing";
  const [previousState, setPreviousState] = useState(voiceState);
  const [status, setStatus] = useState("");
  // Derive the announcement from the state change during render (no effect, no timers).
  if (previousState !== voiceState) {
    setPreviousState(voiceState);
    const nextAnn =
      voiceState === "recording"
        ? t("chat.voice.started")
        : voiceState === "transcribing"
          ? t("chat.voice.transcribing")
          : previousState === "recording"
            ? t("chat.voice.stopped")
            : "";
    setStatus(nextAnn);
  }

  return (
    <div className="flex items-center gap-1.5">
      {/* Always mounted so screen readers pick up changes to it. */}
      <span className="sr-only" role="status">
        {status}
      </span>
      {recording ? (
        <>
          <span className="relative flex size-2 shrink-0" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-destructive/45 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-destructive" />
          </span>
          {/* Visual only (the status line announces recording). Dropped in a narrow, crowded
              toolbar; the pressed mic and the dot still show recording. */}
          <span
            className="min-w-8 font-sans text-xs font-medium tabular-nums text-muted-foreground @max-sm/chat-input:hidden"
            aria-hidden
          >
            {formatElapsed}
          </span>
        </>
      ) : null}
      <ControlTooltip label={t(`chat.voice.${voiceState}`)}>
        <Button
          type="button"
          variant="ghost-toggle-destructive"
          size="icon-md"
          disabled={disabled || transcribing}
          aria-pressed={recording}
          aria-label={t("chat.voice.aria")}
          onClick={() => void toggleRecording()}
        >
          {transcribing ? <Spinner aria-hidden /> : <Mic aria-hidden />}
        </Button>
      </ControlTooltip>
    </div>
  );
}
