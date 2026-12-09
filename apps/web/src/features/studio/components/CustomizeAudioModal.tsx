import type React from "react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { FieldLegend, FieldSet } from "@/shared/components/ui/field";
import { useI18n } from "@/shared/i18n/useI18n";
import type { StudioDialogTheme } from "./customize/dialogContext";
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

const FORMAT_IDS = ["deep_dive", "brief", "critique", "debate"] as const;

const LENGTH_OPTIONS = [
  { value: "short", label: "Short" },
  { value: "default", label: "Default" },
  { value: "long", label: "Long" },
] as const satisfies readonly ToggleOption<AudioConfig["length"]>[];

interface CustomizeAudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (config: AudioConfig) => void;
  /** When true, opens inside a positioned parent (a preview mock-up) instead of the viewport. */
  embedded?: boolean;
  /** Pins light-theme tokens on always-light pages (the auth page). */
  theme?: StudioDialogTheme;
  /** A marketing mock-up (landing, sign-in): hides Discover Prompts and Save as reusable prompt. */
  preview?: boolean;
}

export interface AudioConfig {
  formatId: string;
  length: "short" | "default" | "long";
  focus: string;
}

export const CustomizeAudioModal: React.FC<CustomizeAudioModalProps> = ({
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
    <AudioForm onGenerate={onGenerate} />
  </StudioCustomizeDialog>
);

// Inside DialogContent, which unmounts on close: every open starts from the defaults.
function AudioForm({ onGenerate }: { onGenerate: (config: AudioConfig) => void }) {
  const { t } = useI18n();
  const [formatId, setFormatId] = useState("deep_dive");
  const lengthOptions = LENGTH_OPTIONS.map((o) => ({
    ...o,
    label: o.value === "short" ? t("studio.opt.shortLength") : t(`studio.opt.${o.value}`),
  }));
  const [length, setLength] = useState<AudioConfig["length"]>("default");
  const [focus, setFocus] = useState("");
  return (
    <>
      <StudioCustomizeHeader
        kind="audio"
        title={t("studio.customize.audio.title")}
        description={t("studio.customize.audio.desc")}
        promptLibrary={{ studioTool: "audio", onApplyPrompt: setFocus }}
      />
      <StudioCustomizeBody>
        <FieldSet>
          <FieldLegend variant="label">{t("studio.customize.audio.format")}</FieldLegend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FORMAT_IDS.map((id) => (
              <OptionCard
                key={id}
                title={t(`studio.customize.audio.format.${id}.title`)}
                description={t(`studio.customize.audio.format.${id}.desc`)}
                selected={formatId === id}
                onSelect={() => setFormatId(id)}
              />
            ))}
          </div>
        </FieldSet>
        <OptionToggleGroup
          label={t("studio.customize.audio.length")}
          value={length}
          options={lengthOptions}
          onValueChange={setLength}
        />
        <PromptField
          label={t("studio.customize.audio.focus")}
          placeholder={t("studio.customize.audio.placeholder")}
          value={focus}
          onChange={setFocus}
          studioTool="audio"
        />
      </StudioCustomizeBody>
      <StudioCustomizeFooter>
        <Button onClick={() => onGenerate({ formatId, length, focus })}>
          {t("studio.customize.audio.cta")}
        </Button>
      </StudioCustomizeFooter>
    </>
  );
}
