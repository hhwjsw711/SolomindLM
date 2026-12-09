import type React from "react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { FieldGroup, FieldLegend, FieldSet } from "@/shared/components/ui/field";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { useI18n } from "@/shared/i18n/useI18n";
import type { StudioDialogTheme } from "./customize/dialogContext";
import { InfographicStyleThumbnail } from "./customize/InfographicStyleThumbnail";
import { OptionCard } from "./customize/OptionCard";
import { OptionToggleGroup } from "./customize/OptionToggleGroup";
import type { ToggleOption } from "./customize/options";
import { PromptField } from "./customize/PromptField";
import {
  StudioCustomizeBody,
  StudioCustomizeDialog,
  StudioCustomizeFooter,
  StudioCustomizeHeader,
} from "./customize/StudioCustomizeDialog";

interface VisualStyle {
  id: string;
  label: string;
  hint: string;
}

const VISUAL_STYLES: VisualStyle[] = [
  { id: "auto", label: "Auto-select", hint: "Balanced layout and palette from your content" },
  { id: "sketch_note", label: "Sketch Note", hint: "Loose lines, markers, and handwritten labels" },
  { id: "kawaii", label: "Kawaii", hint: "Soft pastels, rounded shapes, friendly emphasis" },
  {
    id: "professional",
    label: "Professional",
    hint: "Clean grids, restrained color, crisp hierarchy",
  },
  { id: "scientific", label: "Scientific", hint: "Diagrams, scales, and precise annotations" },
  { id: "anime", label: "Anime", hint: "Bold color blocks, expressive outlines, motion cues" },
  { id: "clay", label: "Clay", hint: "Soft volumes, gentle shadows, tactile surfaces" },
  { id: "editorial", label: "Editorial", hint: "Magazine rhythm, strong headline, column flow" },
  {
    id: "instructional",
    label: "Instructional",
    hint: "Numbered flow, clear steps, minimal decoration",
  },
  { id: "bento_grid", label: "Bento Grid", hint: "Modular tiles with varied weights and spacing" },
  { id: "bricks", label: "Bricks", hint: "Stacked blocks with mortar rhythm and repetition" },
];

const ORIENTATION_OPTIONS = [
  { value: "landscape", label: "Landscape" },
  { value: "portrait", label: "Portrait" },
  { value: "square", label: "Square" },
] as const satisfies readonly ToggleOption<InfographicConfig["orientation"]>[];

const DETAIL_OPTIONS = [
  { value: "concise", label: "Concise" },
  { value: "standard", label: "Standard" },
] as const satisfies readonly ToggleOption<InfographicConfig["detailLevel"]>[];

interface CustomizeInfographicModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (config: InfographicConfig) => void;
  /** When true, opens inside a positioned parent (a preview mock-up) instead of the viewport. */
  embedded?: boolean;
  /** Pins light-theme tokens on always-light pages (the auth page). */
  theme?: StudioDialogTheme;
  /** A marketing mock-up (landing, sign-in): hides Discover Prompts and Save as reusable prompt. */
  preview?: boolean;
}

export interface InfographicConfig {
  orientation: "landscape" | "portrait" | "square";
  visualStyle: string;
  detailLevel: "concise" | "standard";
  customPrompt: string;
}

export const CustomizeInfographicModal: React.FC<CustomizeInfographicModalProps> = ({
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
    <InfographicForm onGenerate={onGenerate} />
  </StudioCustomizeDialog>
);

// Inside DialogContent, which unmounts on close: every open starts from the defaults.
function InfographicForm({ onGenerate }: { onGenerate: (config: InfographicConfig) => void }) {
  const { t } = useI18n();
  const [orientation, setOrientation] = useState<InfographicConfig["orientation"]>("landscape");
  const orientationOptions = ORIENTATION_OPTIONS.map((o) => ({
    ...o,
    label: t(`studio.opt.${o.value}`),
  }));
  const detailOptions = DETAIL_OPTIONS.map((o) => ({
    ...o,
    label: t(`studio.opt.${o.value}`),
  }));
  const [visualStyle, setVisualStyle] = useState("auto");
  const [detailLevel, setDetailLevel] = useState<InfographicConfig["detailLevel"]>("standard");
  const [customPrompt, setCustomPrompt] = useState("");
  return (
    <>
      <StudioCustomizeHeader
        kind="infographic"
        title={t("studio.customize.infographic.title")}
        description={t("studio.customize.infographic.desc")}
        promptLibrary={{ studioTool: "infographic", onApplyPrompt: setCustomPrompt }}
      />
      <StudioCustomizeBody>
        <FieldGroup className="grid sm:grid-cols-2">
          <OptionToggleGroup
            label={t("studio.customize.infographic.orientation")}
            value={orientation}
            options={orientationOptions}
            onValueChange={setOrientation}
          />
          <OptionToggleGroup
            label={t("studio.customize.infographic.detail")}
            value={detailLevel}
            options={detailOptions}
            onValueChange={setDetailLevel}
          />
        </FieldGroup>
        <FieldSet>
          <FieldLegend variant="label">{t("studio.customize.infographic.style")}</FieldLegend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {VISUAL_STYLES.map((style) => (
              <OptionCard
                key={style.id}
                title={t(`studio.customize.infographic.style.${style.id}.label` as TranslationKey)}
                description={t(
                  `studio.customize.infographic.style.${style.id}.hint` as TranslationKey
                )}
                selected={visualStyle === style.id}
                onSelect={() => setVisualStyle(style.id)}
                media={<InfographicStyleThumbnail styleId={style.id} />}
              />
            ))}
          </div>
        </FieldSet>
        <PromptField
          label={t("studio.customize.infographic.prompt")}
          placeholder={t("studio.customize.infographic.placeholder")}
          value={customPrompt}
          onChange={setCustomPrompt}
          studioTool="infographic"
        />
      </StudioCustomizeBody>
      <StudioCustomizeFooter>
        <Button onClick={() => onGenerate({ orientation, visualStyle, detailLevel, customPrompt })}>
          {t("studio.customize.infographic.cta")}
        </Button>
      </StudioCustomizeFooter>
    </>
  );
}
