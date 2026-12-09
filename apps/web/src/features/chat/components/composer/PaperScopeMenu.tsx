import type { PaperScope } from "@convex/literatureReview/notebookPapers";
import { FileStack, Library } from "lucide-react";
import { useMemo } from "react";
import { useI18n } from "@/shared/i18n/useI18n";
import { paperScopeLabel } from "../../utils/literatureReviewPapers";
import { ComposerRadioMenu, type ComposerRadioOption } from "./ComposerRadioMenu";

type PaperScopeMenuProps = {
  value: PaperScope;
  /** Selected PDFs and saved papers the review will include. */
  paperCount: number;
  onChange: (value: PaperScope) => void;
  disabled?: boolean;
};

/** Literature review: include the user's selected papers alongside a database search, or alone. */
export function PaperScopeMenu({ value, paperCount, onChange, disabled }: PaperScopeMenuProps) {
  const { locale, t } = useI18n();
  const options = useMemo<ComposerRadioOption<PaperScope>[]>(
    () => [
      {
        id: "papers_and_search",
        title: paperScopeLabel("papers_and_search", paperCount, locale),
        description: t("chat.paperScope.andSearchDesc"),
        icon: Library,
      },
      {
        id: "papers_only",
        title: paperScopeLabel("papers_only", paperCount, locale),
        description: t("chat.paperScope.onlyDesc"),
        icon: FileStack,
      },
    ],
    [locale, paperCount, t]
  );
  return (
    <ComposerRadioMenu
      heading={t("chat.paperScope.heading")}
      options={options}
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  );
}
