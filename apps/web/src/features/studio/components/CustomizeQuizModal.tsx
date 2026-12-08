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

interface CustomizeQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (config: QuizConfig) => void;
  /** When true, opens inside a positioned parent (a preview mock-up) instead of the viewport. */
  embedded?: boolean;
  /** Pins light-theme tokens on always-light pages (the auth page). */
  theme?: StudioDialogTheme;
  /** A marketing mock-up (landing, sign-in): hides Discover Prompts and Save as reusable prompt. */
  preview?: boolean;
}

export interface QuizConfig {
  count: "fewer" | "standard" | "more";
  difficulty: "easy" | "medium" | "hard";
  focus: string;
}

export const CustomizeQuizModal: React.FC<CustomizeQuizModalProps> = ({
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
    <QuizForm onGenerate={onGenerate} />
  </StudioCustomizeDialog>
);

// Inside DialogContent, which unmounts on close: every open starts from the defaults.
function QuizForm({ onGenerate }: { onGenerate: (config: QuizConfig) => void }) {
  const { t } = useI18n();
  const [count, setCount] = useState<QuizConfig["count"]>("standard");
  const countOptions = COUNT_OPTIONS.map((o) => ({ ...o, label: t(`studio.opt.${o.value}`) }));
  const difficultyOptions = DIFFICULTY_OPTIONS.map((o) => ({
    ...o,
    label: t(`studio.opt.${o.value}`),
  }));
  const [difficulty, setDifficulty] = useState<QuizConfig["difficulty"]>("medium");
  const [focus, setFocus] = useState("");
  return (
    <>
      <StudioCustomizeHeader
        kind="quiz"
        title={t("studio.customize.quiz.title")}
        description={t("studio.customize.quiz.desc")}
        promptLibrary={{ studioTool: "quiz", onApplyPrompt: setFocus }}
      />
      <StudioCustomizeBody>
        <FieldGroup className="grid sm:grid-cols-2">
          <OptionToggleGroup
            label={t("studio.customize.quiz.count")}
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
          placeholder={t("studio.customize.quiz.placeholder")}
          value={focus}
          onChange={setFocus}
          studioTool="quiz"
        />
      </StudioCustomizeBody>
      <StudioCustomizeFooter>
        <Button onClick={() => onGenerate({ count, difficulty, focus })}>
          {t("studio.customize.quiz.cta")}
        </Button>
      </StudioCustomizeFooter>
    </>
  );
}
