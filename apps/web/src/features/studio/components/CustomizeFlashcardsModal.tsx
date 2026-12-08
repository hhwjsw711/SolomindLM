import type React from "react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { FieldGroup } from "@/shared/components/ui/field";
import { useI18n } from "@/shared/i18n/useI18n";
import type { StudioDialogTheme } from "./customize/dialogContext";
import { OptionToggleGroup } from "./customize/OptionToggleGroup";
import { COUNT_OPTIONS, DIFFICULTY_OPTIONS } from "./customize/options";
import { PromptField } from "./customize/PromptField";
import {
  StudioCustomizeBody,
  StudioCustomizeDialog,
  StudioCustomizeFooter,
  StudioCustomizeHeader,
} from "./customize/StudioCustomizeDialog";

interface CustomizeFlashcardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (config: FlashcardConfig) => void;
  /** When true, opens inside a positioned parent (a preview mock-up) instead of the viewport. */
  embedded?: boolean;
  /** Pins light-theme tokens on always-light pages (the auth page). */
  theme?: StudioDialogTheme;
  /** A marketing mock-up (landing, sign-in): hides Discover Prompts and Save as reusable prompt. */
  preview?: boolean;
}

export interface FlashcardConfig {
  count: "fewer" | "standard" | "more";
  difficulty: "easy" | "medium" | "hard";
  topic: string;
}

export const CustomizeFlashcardsModal: React.FC<CustomizeFlashcardsModalProps> = ({
  isOpen,
  onClose,
  onGenerate,
  embedded = false,
  theme,
  preview = false,
}) => (
  <StudioCustomizeDialog
    open={isOpen}
    onClose={onClose}
    embedded={embedded}
    theme={theme}
    preview={preview}
  >
    <FlashcardsForm onGenerate={onGenerate} />
  </StudioCustomizeDialog>
);

// Inside DialogContent, which unmounts on close: every open starts from the defaults.
function FlashcardsForm({ onGenerate }: { onGenerate: (config: FlashcardConfig) => void }) {
  const { t } = useI18n();
  const [count, setCount] = useState<FlashcardConfig["count"]>("standard");
  const countOptions = COUNT_OPTIONS.map((o) => ({ ...o, label: t(`studio.opt.${o.value}`) }));
  const difficultyOptions = DIFFICULTY_OPTIONS.map((o) => ({
    ...o,
    label: t(`studio.opt.${o.value}`),
  }));
  const [difficulty, setDifficulty] = useState<FlashcardConfig["difficulty"]>("medium");
  const [topic, setTopic] = useState("");
  return (
    <>
      <StudioCustomizeHeader
        kind="flashcard"
        title={t("studio.customize.flashcards.title")}
        description={t("studio.customize.flashcards.desc")}
        promptLibrary={{ studioTool: "flashcards", onApplyPrompt: setTopic }}
      />
      <StudioCustomizeBody>
        <FieldGroup className="grid sm:grid-cols-2">
          <OptionToggleGroup
            label={t("studio.customize.flashcards.count")}
            value={count}
            options={countOptions}
            onValueChange={setCount}
          />
          <OptionToggleGroup
            label={t("studio.customize.flashcards.difficulty")}
            value={difficulty}
            options={difficultyOptions}
            onValueChange={setDifficulty}
          />
        </FieldGroup>
        <PromptField
          label={t("studio.customize.flashcards.focus")}
          placeholder={t("studio.customize.flashcards.placeholder")}
          value={topic}
          onChange={setTopic}
          studioTool="flashcards"
        />
      </StudioCustomizeBody>
      <StudioCustomizeFooter>
        <Button onClick={() => onGenerate({ count, difficulty, topic })}>
          {t("studio.customize.flashcards.cta")}
        </Button>
      </StudioCustomizeFooter>
    </>
  );
}
