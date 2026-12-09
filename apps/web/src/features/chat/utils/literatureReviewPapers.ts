import type { PaperScope } from "@convex/literatureReview/notebookPapers";
import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";
import type { Source } from "@/shared/types";

/**
 * Selected notebook sources a literature review can include as papers (#301): finished PDFs and
 * saved papers. The server applies the same rule again, so this only decides what the composer offers.
 */
export function selectedNotebookPaperIds(sources: readonly Source[]): string[] {
  return sources
    .filter(
      (s) => s.selected && s.status === "completed" && (s.type === "PDF" || s.type === "PAPER")
    )
    .map((s) => s.id);
}

export function paperScopeLabel(
  scope: PaperScope,
  paperCount: number,
  locale: UiLocale = "en"
): string {
  if (scope === "papers_only") {
    return paperCount === 1
      ? translate(locale, "research.papers.scopeOnlyOne")
      : translate(locale, "research.papers.scopeOnlyMany", { count: paperCount });
  }
  return paperCount === 1
    ? translate(locale, "research.papers.scopeAndSearchOne")
    : translate(locale, "research.papers.scopeAndSearchMany", { count: paperCount });
}

interface IncludedRowLike {
  isIncluded: boolean;
  citation: { sourceApi: string } | null;
}

/** Included table rows split into the user's notebook papers and papers found by search. */
export function countNotebookAndSearchPapers(rows: readonly IncludedRowLike[]): {
  notebook: number;
  search: number;
} {
  let notebook = 0;
  let search = 0;
  for (const row of rows) {
    if (!row.isIncluded) continue;
    if (row.citation?.sourceApi === "notebook") notebook++;
    else search++;
  }
  return { notebook, search };
}

/** How the completion message counts the included papers. */
export function includedPapersPhrase(
  {
    notebook,
    search,
  }: {
    notebook: number;
    search: number;
  },
  locale: UiLocale = "en"
): string {
  if (notebook === 0) return translate(locale, "research.papers.includedSearchOnly", { search });
  if (search === 0) {
    return notebook === 1
      ? translate(locale, "research.papers.includedNotebookOnlyOne")
      : translate(locale, "research.papers.includedNotebookOnlyMany", { notebook });
  }
  return translate(locale, "research.papers.includedBoth", { notebook, search });
}
