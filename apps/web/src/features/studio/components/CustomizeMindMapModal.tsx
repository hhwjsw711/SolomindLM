import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { useI18n } from "@/shared/i18n/useI18n";
import { PromptField } from "./customize/PromptField";
import {
  StudioCustomizeBody,
  StudioCustomizeDialog,
  StudioCustomizeFooter,
  StudioCustomizeHeader,
} from "./customize/StudioCustomizeDialog";

export interface MindMapConfig {
  customPrompt: string;
}

interface CustomizeMindMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (config: MindMapConfig) => void;
}

export function CustomizeMindMapModal({ isOpen, onClose, onGenerate }: CustomizeMindMapModalProps) {
  return (
    <StudioCustomizeDialog open={isOpen} onClose={onClose}>
      <MindMapForm onGenerate={onGenerate} />
    </StudioCustomizeDialog>
  );
}

// Inside DialogContent, which unmounts on close: every open starts with an empty prompt.
function MindMapForm({ onGenerate }: { onGenerate: (config: MindMapConfig) => void }) {
  const { t } = useI18n();
  const [customPrompt, setCustomPrompt] = useState("");
  return (
    <>
      <StudioCustomizeHeader
        kind="mindmap"
        title={t("studio.customize.mindmap.title")}
        description={t("studio.customize.mindmap.desc")}
        promptLibrary={{ studioTool: "mindmap", onApplyPrompt: setCustomPrompt }}
      />
      <StudioCustomizeBody>
        <PromptField
          label={t("studio.customize.mindmap.prompt")}
          description={t("studio.customize.mindmap.promptDesc")}
          placeholder={t("studio.customize.mindmap.placeholder")}
          value={customPrompt}
          onChange={setCustomPrompt}
          studioTool="mindmap"
        />
      </StudioCustomizeBody>
      <StudioCustomizeFooter>
        <Button onClick={() => onGenerate({ customPrompt })}>
          {t("studio.customize.mindmap.cta")}
        </Button>
      </StudioCustomizeFooter>
    </>
  );
}
