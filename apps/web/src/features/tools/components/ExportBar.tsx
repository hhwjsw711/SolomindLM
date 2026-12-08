import { Copy, Download } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { useToast } from "@/shared/contexts/useToast";
import { useI18n } from "@/shared/i18n/useI18n";
import {
  downloadTextFile,
  exportFileName,
  toAnkiText,
  toCsv,
  toQuizletText,
} from "../lib/flashcardExport";
import type { FreeDeck } from "../lib/freeToolClient";

export function ExportBar({ deck }: { deck: FreeDeck }) {
  const toast = useToast();
  const { t } = useI18n();

  const copyForQuizlet = async () => {
    try {
      await navigator.clipboard.writeText(toQuizletText(deck.cards));
      toast.success(t("tools.export.copiedToast"));
    } catch {
      toast.error(t("tools.export.copyFailedToast"));
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="secondary"
        onClick={() =>
          downloadTextFile(exportFileName(deck.title, "txt"), toAnkiText(deck.cards), "text/plain")
        }
      >
        <Download /> {t("tools.export.downloadAnki")}
      </Button>
      <Button variant="secondary" onClick={copyForQuizlet}>
        <Copy /> {t("tools.export.copyQuizlet")}
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          downloadTextFile(exportFileName(deck.title, "csv"), toCsv(deck.cards), "text/csv")
        }
      >
        <Download /> {t("tools.export.csv")}
      </Button>
    </div>
  );
}
