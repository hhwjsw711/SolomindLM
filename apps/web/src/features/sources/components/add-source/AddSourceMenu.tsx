import {
  ChevronRight,
  CircleAlert,
  FileText,
  Fingerprint,
  Globe,
  HardDrive,
  type LucideIcon,
  PenLine,
  TriangleAlert,
  Upload,
  Youtube,
} from "lucide-react";
import type React from "react";
import { useId } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/shared/components/ui/item";
import { useI18n } from "@/shared/i18n/useI18n";
import { isGoogleDrivePickerConfigured } from "../GoogleDrivePicker";
import type { AddSourceStep } from "./types";

const ACCEPTED_FILES =
  ".pdf,.docx,.pptx,.txt,.md,.json,.csv,.png,.jpg,.jpeg,.avif,.wav,.mp3,.m4a,.webm,.flac";

interface MenuOption {
  key: string;
  label: string;
  hint: string;
  icon: LucideIcon;
  onClick: () => void;
}

interface AddSourceMenuProps {
  canUpload: boolean;
  showAuthWarning: boolean;
  limitReached: boolean;
  maxSources: number;
  isDragging: boolean;
  onDragEnter: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  fileInputRef?: React.RefObject<HTMLInputElement | null>;
  onFileSelect?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Key of the option to focus when the menu mounts (the one that opened the previous step). */
  focusKey?: string | null;
  onSelect: (step: AddSourceStep) => void;
  onDiscover: () => void;
  onGoogleDrive: () => void;
}

export function AddSourceMenu({
  canUpload,
  showAuthWarning,
  limitReached,
  maxSources,
  isDragging,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  fileInputRef,
  onFileSelect,
  focusKey,
  onSelect,
  onDiscover,
  onGoogleDrive,
}: AddSourceMenuProps) {
  const { t } = useI18n();
  const openFilePicker = () => fileInputRef?.current?.click();

  const linkOptions: MenuOption[] = [
    {
      key: "website",
      label: t("sources.add.optWebsite"),
      hint: t("sources.add.optWebsiteHint"),
      icon: Globe,
      onClick: () => onSelect("website"),
    },
    {
      key: "video",
      label: t("sources.add.optVideo"),
      hint: t("sources.add.optVideoHint"),
      icon: Youtube,
      onClick: () => onSelect("video"),
    },
    {
      key: "text",
      label: t("sources.add.optText"),
      hint: t("sources.add.optTextHint"),
      icon: FileText,
      onClick: () => onSelect("text"),
    },
    ...(isGoogleDrivePickerConfigured
      ? [
          {
            key: "drive",
            label: t("sources.add.optDrive"),
            hint: t("sources.add.optDriveHint"),
            icon: HardDrive,
            onClick: onGoogleDrive,
          },
        ]
      : []),
  ];

  const paperOptions: MenuOption[] = [
    {
      key: "doi",
      label: t("sources.add.optDoi"),
      hint: t("sources.add.optDoiHint"),
      icon: Fingerprint,
      onClick: () => onSelect("doi"),
    },
    {
      key: "bibtex",
      label: t("sources.add.optBibtex"),
      hint: t("sources.add.optBibtexHint"),
      icon: FileText,
      onClick: () => onSelect("bibtex"),
    },
    {
      key: "manual",
      label: t("sources.add.optManual"),
      hint: t("sources.add.optManualHint"),
      icon: PenLine,
      onClick: () => onSelect("manual"),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <p className="max-w-prose text-sm text-muted-foreground">{t("sources.add.intro")}</p>
        <Button
          type="button"
          variant="outline"
          className="hidden sm:inline-flex"
          onClick={onDiscover}
        >
          <Globe /> {t("sources.add.discover")}
        </Button>
      </div>

      {fileInputRef && onFileSelect && (
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={onFileSelect}
          accept={ACCEPTED_FILES}
          multiple
        />
      )}

      <div
        data-testid="source-dropzone"
        data-state={isDragging ? "dragging" : "idle"}
        aria-disabled={!canUpload || undefined}
        onClick={() => canUpload && openFilePicker()}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
        className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border border-dashed border-hairline bg-muted/40 px-4 py-6 text-center sm:px-6 sm:py-10 transition-colors hover:bg-muted/60 aria-disabled:hover:bg-muted/40 data-[state=dragging]:border-primary data-[state=dragging]:bg-primary/10 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
      >
        <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Upload className="size-6" />
        </span>
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-lg">{t("sources.add.uploadHeading")}</h3>
          {/* Drag and drop needs a pointer; phones just get the button. */}
          <p className="hidden font-sans text-sm text-muted-foreground sm:block">
            {t("sources.add.dragOr")}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          disabled={!canUpload}
          onClick={(e) => {
            e.stopPropagation();
            openFilePicker();
          }}
        >
          {t("sources.add.chooseFiles")}
        </Button>
        <p className="max-w-xl font-sans text-xs text-muted-foreground">
          PDF, Word, PowerPoint, Text, Markdown, JSON, CSV, PNG, JPEG, AVIF, WAV, MP3, M4A, WebM,
          FLAC
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <OptionGroup
          heading={t("sources.add.groupLinks")}
          options={linkOptions}
          disabled={!canUpload}
          focusKey={focusKey}
        />
        <OptionGroup
          heading={t("sources.add.groupPapers")}
          options={paperOptions}
          disabled={!canUpload}
          focusKey={focusKey}
        />
      </div>

      {showAuthWarning && (
        <Alert variant="warning">
          <TriangleAlert />
          <AlertTitle>{t("sources.add.authTitle")}</AlertTitle>
          <AlertDescription>{t("sources.add.authBody")}</AlertDescription>
        </Alert>
      )}
      {limitReached && (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertTitle>{t("sources.add.limitTitle")}</AlertTitle>
          <AlertDescription>{t("sources.add.limitBody", { max: maxSources })}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}

function OptionGroup({
  heading,
  options,
  disabled,
  focusKey,
}: {
  heading: string;
  options: MenuOption[];
  disabled: boolean;
  focusKey?: string | null;
}) {
  const baseId = useId();
  const headingId = `${baseId}-heading`;
  return (
    <div className="flex flex-col gap-2">
      <h3 id={headingId} className="font-sans text-xs font-medium text-muted-foreground">
        {heading}
      </h3>
      <ItemGroup variant="grouped" aria-labelledby={headingId}>
        {options.map((o) => {
          const hintId = `${baseId}-${o.key}`;
          return (
            <div key={o.key} role="listitem">
              <Item asChild size="sm" className="w-full text-left">
                <button
                  type="button"
                  className="hover:bg-muted/60 disabled:pointer-events-none disabled:opacity-50"
                  disabled={disabled}
                  autoFocus={o.key === focusKey}
                  onClick={o.onClick}
                  aria-label={o.label}
                  aria-describedby={hintId}
                >
                  <ItemMedia variant="icon">
                    <o.icon />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{o.label}</ItemTitle>
                    <ItemDescription id={hintId}>{o.hint}</ItemDescription>
                  </ItemContent>
                  <ChevronRight aria-hidden className="size-4 text-muted-foreground" />
                </button>
              </Item>
            </div>
          );
        })}
      </ItemGroup>
    </div>
  );
}
