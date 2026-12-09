import { useCallback, useState } from "react";
import type { UiLocale } from "@/shared/i18n/locales";
import { useI18n } from "@/shared/i18n/useI18n";
import { NotebookItem } from "@/shared/types/index";

export type SortOption = "date" | "title";

export interface UseNotebookSortingReturn {
  sortOption: SortOption;
  setSortOption: (option: SortOption) => void;
  getSortedNotebooks: (items: NotebookItem[]) => NotebookItem[];
}

function getNotebookSortTime(item: NotebookItem): number {
  if (typeof item.updated_at === "number" && Number.isFinite(item.updated_at)) {
    return item.updated_at;
  }
  if (typeof item.created_at === "number" && Number.isFinite(item.created_at)) {
    return item.created_at;
  }
  const parsed = Date.parse(item.date);
  return Number.isNaN(parsed) ? 0 : parsed;
}

/**
 * A sorted copy: newest first by timestamp/date, or A to Z by title.
 */
function sortNotebooks(
  items: NotebookItem[],
  sortOption: SortOption,
  locale: UiLocale = "en"
): NotebookItem[] {
  if (sortOption === "title") {
    const collatorLocale = locale === "zh-CN" ? "zh-CN" : "en";
    return [...items].sort((a, b) => a.title.localeCompare(b.title, collatorLocale));
  }
  return items
    .map((item) => ({ item, time: getNotebookSortTime(item) }))
    .sort((a, b) => b.time - a.time)
    .map(({ item }) => item);
}

export function useNotebookSorting(): UseNotebookSortingReturn {
  const { locale } = useI18n();
  const [sortOption, setSortOption] = useState<SortOption>("date");

  const getSortedNotebooks = useCallback(
    (items: NotebookItem[]) => sortNotebooks(items, sortOption, locale),
    [sortOption, locale]
  );

  return {
    sortOption,
    setSortOption,
    getSortedNotebooks,
  };
}
