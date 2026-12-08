import type React from "react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { FieldGroup } from "@/shared/components/ui/field";
import { useI18n } from "@/shared/i18n/useI18n";
import type { StudioDialogTheme } from "./customize/dialogContext";
import { OptionToggleGroup } from "./customize/OptionToggleGroup";
import { COUNT_OPTIONS, DIFFICULTY_OPTIONS, type ToggleOption } from "./customize/options";
import { PromptField } from "./customize/PromptField";
import {
  StudioCustomizeBody,
  StudioCustomizeDialog,
  StudioCustomizeFooter,
  StudioCustomizeHeader,
} from "./customize/StudioCustomizeDialog";

interface CustomizeWrittenQuestionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (config: WrittenQuestionsConfig) => void;
  /** When true, opens inside a positioned parent (a preview mock-up) instead of the viewport. */
  embedded?: boolean;
  /** Pins light-theme tokens on always-light pages (the auth page). */
  theme?: StudioDialogTheme;
  /** A marketing mock-up (landing, sign-in): hides Discover Prompts and Save as reusable prompt. */
  preview?: boolean;
}

export interface WrittenQuestionsConfig {
  count: "fewer" | "standard" | "more";
  difficulty: "easy" | "medium" | "hard";
  questionType: "short" | "essay";
  focus: string;
}

const QUESTION_TYPE_OPTIONS = [
  { value: "short", label: "Short" },
  { value: "essay", label: "Essay" },
] as const satisfies readonly ToggleOption<WrittenQuestionsConfig["questionType"]>[];

export const CustomizeWrittenQuestionsModal: React.FC<CustomizeWrittenQuestionsModalProps> = ({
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
    wide
  >
    <WrittenQuestionsForm onGenerate={onGenerate} />
  </StudioCustomizeDialog>
);

// Inside DialogContent, which unmounts on close: every open starts from the defaults.
function WrittenQuestionsForm({
  onGenerate,
}: {
  onGenerate: (config: WrittenQuestionsConfig) => void;
}) {
  const { t } = useI18n();
  const [count, setCount] = useState<WrittenQuestionsConfig["count"]>("standard");
  const countOptions = COUNT_OPTIONS.map((o) => ({ ...o, label: t(`studio.opt.${o.value}`) }));
  const questionTypeOptions = QUESTION_TYPE_OPTIONS.map((o) => ({
    ...o,
    label: t(`studio.opt.${o.value}`),
  }));
  const difficultyOptions = DIFFICULTY_OPTIONS.map((o) => ({
    ...o,
    label: t(`studio.opt.${o.value}`),
  }));
  const [difficulty, setDifficulty] = useState<WrittenQuestionsConfig["difficulty"]>("medium");
  const [questionType, setQuestionType] = useState<WrittenQuestionsConfig["questionType"]>("short");
  const [focus, setFocus] = useState("");
  return (
    <>
      <StudioCustomizeHeader
        kind="written"
        title={t("studio.customize.written.title")}
        description={t("studio.customize.written.desc")}
        promptLibrary={{ studioTool: "writtenQuestions", onApplyPrompt: setFocus }}
      />
      <StudioCustomizeBody>
        <FieldGroup className="grid lg:grid-cols-3">
          <OptionToggleGroup
            label={t("studio.customize.quiz.count")}
            value={count}
            options={countOptions}
            onValueChange={setCount}
          />
          <OptionToggleGroup
            label={t("studio.customize.written.type")}
            value={questionType}
            options={questionTypeOptions}
            onValueChange={setQuestionType}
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
          placeholder={t("studio.customize.written.placeholder")}
          value={focus}
          onChange={setFocus}
          studioTool="writtenQuestions"
        />
      </StudioCustomizeBody>
      <StudioCustomizeFooter>
        <Button onClick={() => onGenerate({ count, difficulty, questionType, focus })}>
          {t("studio.customize.written.cta")}
        </Button>
      </StudioCustomizeFooter>
    </>
  );
}
