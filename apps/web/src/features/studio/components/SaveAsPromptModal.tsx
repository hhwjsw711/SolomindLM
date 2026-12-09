import { Bookmark, Eye, X } from "lucide-react";
import type React from "react";
import { useId, useState } from "react";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { Checkbox } from "@/shared/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Spinner } from "@/shared/components/ui/spinner";
import { Textarea } from "@/shared/components/ui/textarea";
import { useToast } from "@/shared/contexts/useToast";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { useI18n } from "@/shared/i18n/useI18n";
import { getUserFacingErrorMessage } from "@/shared/utils/errorParser";
import { type StudioTool, useCreatePrompt, usePublishPrompt } from "../services/promptsApi";
import { useStudioDialogTheme } from "./customize/dialogContext";

interface SaveAsPromptBaseProps {
  isOpen: boolean;
  onClose: () => void;
  studioTool: StudioTool;
  /** Pre-filled prompt text from the Customize dialog. */
  initialPromptText: string;
  /** Optional notebook ID to associate with the prompt. */
  notebookId?: string;
}

/** A `trigger` always comes with the `onOpen` that opens it: the dialog is controlled by `isOpen`. */
type SaveAsPromptTriggerProps =
  | {
      /** The button that opens it. Radix returns focus there when the dialog closes. */
      trigger: React.ReactElement;
      /** Called when `trigger` is clicked. */
      onOpen: () => void;
    }
  | { trigger?: never; onOpen?: never };

type SaveAsPromptModalProps = SaveAsPromptBaseProps & SaveAsPromptTriggerProps;

const TOOL_LABEL_KEYS: Record<StudioTool, TranslationKey> = {
  report: "studio.prompts.tool.report",
  spreadsheet: "studio.prompts.tool.spreadsheet",
  infographic: "studio.prompts.tool.infographic",
  flashcards: "studio.prompts.tool.flashcards",
  quiz: "studio.prompts.tool.quiz",
  audio: "studio.prompts.tool.audio",
  writtenQuestions: "studio.prompts.tool.writtenQuestions",
  mindmap: "studio.prompts.tool.mindmap",
};

const TITLE_MAX = 100;
const DESCRIPTION_MAX = 300;
const PROMPT_MAX = 2000;

export const SaveAsPromptModal: React.FC<SaveAsPromptModalProps> = ({
  isOpen,
  onClose,
  studioTool,
  initialPromptText,
  notebookId,
  trigger,
  onOpen,
}) => {
  const theme = useStudioDialogTheme();
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(next) => {
        if (next) onOpen?.();
        else onClose();
      }}
    >
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent
        data-testid="save-as-prompt-modal"
        showCloseButton={false}
        size="wide"
        padding="none"
        theme={theme}
        className="sm:max-w-lg"
      >
        <SavePromptForm
          studioTool={studioTool}
          initialPromptText={initialPromptText}
          notebookId={notebookId}
          onClose={onClose}
        />
      </DialogContent>
    </Dialog>
  );
};

interface SavePromptFormProps {
  studioTool: StudioTool;
  initialPromptText: string;
  notebookId?: string;
  onClose: () => void;
}

// Lives inside DialogContent, which Radix unmounts on close: every open starts from the Customize
// dialog's current text, and edits made here stick.
function SavePromptForm({
  studioTool,
  initialPromptText,
  notebookId,
  onClose,
}: SavePromptFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [promptText, setPromptText] = useState(initialPromptText);
  const [makePublic, setMakePublic] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const createPrompt = useCreatePrompt();
  const publishPrompt = usePublishPrompt();
  const { t } = useI18n();
  const { success, error: showError } = useToast();
  const id = useId();

  const handleSave = async () => {
    if (!title.trim()) {
      showError(t("studio.prompts.saveModal.titleRequired"));
      return;
    }
    if (!promptText.trim()) {
      showError(t("studio.prompts.saveModal.textRequired"));
      return;
    }
    setIsSaving(true);
    try {
      // Create the prompt (always private at first), then publish it if asked.
      const promptId = await createPrompt({
        title: title.trim(),
        description: description.trim() || undefined,
        promptText: promptText.trim(),
        studioTool,
        notebookId,
      });
      if (makePublic && promptId) {
        await publishPrompt(promptId);
        success(t("studio.prompts.saveModal.savedAndPublished"));
      } else {
        success(t("studio.prompts.saveModal.savedLocal"));
      }
      onClose();
    } catch (err) {
      showError(getUserFacingErrorMessage(err, t("studio.prompts.saveFailed")));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <div className="flex items-start gap-3 px-6 pt-6 pb-4">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p
            data-testid="save-as-prompt-tool-label"
            className="font-sans text-xs text-muted-foreground"
          >
            {t(TOOL_LABEL_KEYS[studioTool])}
          </p>
          <DialogTitle>{t("studio.prompts.saveModal.title")}</DialogTitle>
          <DialogDescription>{t("studio.prompts.saveModal.desc")}</DialogDescription>
        </div>
        <DialogClose asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t("common.close")}
            data-testid="save-as-prompt-close"
          >
            <X />
          </Button>
        </DialogClose>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-4">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-title`}>
              {t("studio.prompts.saveModal.titleLabel")}{" "}
              <span aria-hidden className="text-destructive">
                *
              </span>
            </FieldLabel>
            <Input
              id={`${id}-title`}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("studio.prompts.saveModal.titlePlaceholder")}
              maxLength={TITLE_MAX}
              required
            />
            <CharacterCount length={title.length} max={TITLE_MAX} />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-description`}>
              {t("studio.prompts.saveModal.descLabel")}
            </FieldLabel>
            <Input
              id={`${id}-description`}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t("studio.prompts.saveModal.descPlaceholder")}
              maxLength={DESCRIPTION_MAX}
            />
            <CharacterCount length={description.length} max={DESCRIPTION_MAX} />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-prompt`}>
              {t("studio.prompts.saveModal.textLabel")}{" "}
              <span aria-hidden className="text-destructive">
                *
              </span>
            </FieldLabel>
            <Textarea
              id={`${id}-prompt`}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder={t("studio.prompts.saveModal.textPlaceholder")}
              maxLength={PROMPT_MAX}
              className="h-32 resize-none"
            />
            <CharacterCount length={promptText.length} max={PROMPT_MAX} />
          </Field>
          <Field orientation="horizontal">
            <Checkbox
              id={`${id}-public`}
              data-testid="save-as-prompt-visibility-toggle"
              checked={makePublic}
              onCheckedChange={(checked) => setMakePublic(checked === true)}
            />
            <FieldContent>
              <FieldLabel htmlFor={`${id}-public`}>
                {t("studio.prompts.saveModal.sharePublic")}
              </FieldLabel>
              <FieldDescription>
                {makePublic
                  ? t("studio.prompts.saveModal.sharePublicDesc")
                  : t("studio.prompts.saveModal.privateDesc")}
              </FieldDescription>
            </FieldContent>
          </Field>
          {makePublic && (
            <Alert>
              <Eye />
              <AlertDescription>{t("studio.prompts.saveModal.publicAlert")}</AlertDescription>
            </Alert>
          )}
        </FieldGroup>
      </div>

      <div className="px-6 pt-2 pb-6">
        <DialogFooter>
          <Button variant="ghost" onClick={onClose} disabled={isSaving}>
            {t("common.cancel")}
          </Button>
          <Button
            onClick={() => void handleSave()}
            disabled={isSaving || !title.trim() || !promptText.trim()}
          >
            {isSaving ? (
              <Spinner data-icon="inline-start" />
            ) : (
              <Bookmark data-icon="inline-start" />
            )}
            {isSaving
              ? t("studio.prompts.saveModal.saving")
              : t("studio.prompts.saveModal.saveCta")}
          </Button>
        </DialogFooter>
      </div>
    </>
  );
}

function CharacterCount({ length, max }: { length: number; max: number }) {
  return (
    <p className="text-right font-sans text-xs tabular-nums text-muted-foreground">{`${length}/${max}`}</p>
  );
}
