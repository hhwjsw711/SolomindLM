import type React from "react";
import { useId, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import { Spinner } from "@/shared/components/ui/spinner";
import { Textarea } from "@/shared/components/ui/textarea";
import { useToast } from "@/shared/contexts/useToast";
import { useI18n } from "@/shared/i18n/useI18n";
import { type StepFormProps, useReportBusy } from "./types";

const COPY = {
  website: {
    labelKey: "sources.add.link.websiteLabel" as const,
    placeholder: "https://example.com\nhttps://another-example.com",
    placeholderKey: null,
    hintKey: "sources.add.link.websiteHint" as const,
  },
  video: {
    labelKey: "sources.add.link.videoLabel" as const,
    placeholder: null,
    placeholderKey: "sources.add.link.videoPlaceholder" as const,
    hintKey: "sources.add.link.videoHint" as const,
  },
} as const;

interface LinkFormProps extends StepFormProps {
  kind: keyof typeof COPY;
  onUpload: (urls: string[]) => Promise<void>;
  isUploading: boolean;
}

export function LinkForm({ kind, onUpload, isUploading, onDone, onBusyChange }: LinkFormProps) {
  const { t } = useI18n();
  const { error: showError } = useToast();
  const [value, setValue] = useState("");
  const id = useId();
  const copy = COPY[kind];
  // Busy blocks closing, so report only this form's own submit: `isUploading` is shared with file
  // uploads started from the menu, which must not trap the user in this step.
  const [submitting, setSubmitting] = useState(false);
  const pending = isUploading || submitting;
  useReportBusy(submitting, onBusyChange);

  const submit = async () => {
    if (!value.trim() || pending) return;
    const urls = value
      .split(/\s+/)
      .map((url) => url.trim())
      .filter((url) => url.startsWith("http://") || url.startsWith("https://"));
    if (urls.length === 0) {
      showError(t("sources.add.link.invalidUrl"));
      return;
    }
    setSubmitting(true);
    try {
      await onUpload(urls);
      onDone();
    } catch {
      // useSourceUpload already toasted; keep the step open so the user can fix the input.
    } finally {
      setSubmitting(false);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      void submit();
    }
  };

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor={id}>{t(copy.labelKey)}</FieldLabel>
          <Textarea
            id={id}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={copy.placeholderKey ? t(copy.placeholderKey) : copy.placeholder}
            disabled={pending}
            autoFocus
            className="h-32 resize-none"
          />
          <FieldDescription>{t(copy.hintKey)}</FieldDescription>
        </Field>
      </FieldGroup>
      <div className="flex justify-end">
        <Button type="submit" disabled={!value.trim() || pending}>
          {pending ? (
            <>
              <Spinner aria-hidden /> {t("sources.add.adding")}
            </>
          ) : (
            t("sources.add.addSourcesCta")
          )}
        </Button>
      </div>
    </form>
  );
}
