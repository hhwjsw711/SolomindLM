import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";
import type { FolderItem, NotebookItem } from "@/shared/types/index";

/** "Sep 12" this year, "Mar 3, 2025" otherwise; null for missing or invalid input. */
export function formatShortDate(
  value: string | number | null | undefined,
  now: Date = new Date(),
  locale: UiLocale = "en"
): string | null {
  if (value === undefined || value === null || value === "") return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const sameYear = date.getFullYear() === now.getFullYear();
  return date.toLocaleDateString(locale === "zh-CN" ? "zh-CN" : "en-US", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  });
}

/**
 * Created date, not "edited": `notebooks.updatedAt` only moves on rename/customize/move, so an
 * "edited" label would be wrong after adding sources or chatting. No count when the listing
 * doesn't carry one (public listings).
 */
export function notebookMeta(
  notebook: Pick<NotebookItem, "sourceCount" | "created_at">,
  now?: Date,
  locale: UiLocale = "en"
): string {
  const parts: string[] = [];
  if (notebook.sourceCount !== undefined) {
    parts.push(
      notebook.sourceCount === 1
        ? translate(locale, "notebooks.meta.sourceOne", { count: notebook.sourceCount })
        : translate(locale, "notebooks.meta.sourceMany", { count: notebook.sourceCount })
    );
  }
  const date = formatShortDate(notebook.created_at, now, locale);
  if (date) parts.push(date);
  return parts.join(" · ");
}

export const folderMeta = (
  folder: Pick<FolderItem, "notebookCount">,
  locale: UiLocale = "en"
): string => {
  const n = folder.notebookCount ?? 0;
  return n === 1
    ? translate(locale, "notebooks.meta.notebookOne", { count: n })
    : translate(locale, "notebooks.meta.notebookMany", { count: n });
};
