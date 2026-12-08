import { LayoutGrid, List } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/shared/components/ui/toggle-group";
import { useI18n } from "@/shared/i18n/useI18n";
import type { SortOption } from "../../hooks/useNotebookSorting";
import type { ViewMode } from "./CardGrid";

interface ViewControlsProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sortOption: SortOption;
  onSortChange: (option: SortOption) => void;
}

export function ViewControls({
  viewMode,
  onViewModeChange,
  sortOption,
  onSortChange,
}: ViewControlsProps) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-2">
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        value={viewMode}
        onValueChange={(value) => value && onViewModeChange(value as ViewMode)}
        aria-label={t("home.viewLabel")}
      >
        <ToggleGroupItem value="grid" aria-label={t("home.gridView")}>
          <LayoutGrid />
        </ToggleGroupItem>
        <ToggleGroupItem value="list" aria-label={t("home.listView")}>
          <List />
        </ToggleGroupItem>
      </ToggleGroup>
      <Select value={sortOption} onValueChange={(value) => onSortChange(value as SortOption)}>
        <SelectTrigger size="sm" aria-label={t("home.sortNotebooks")} className="w-32 sm:w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" align="end">
          <SelectItem value="date">{t("home.sortRecent")}</SelectItem>
          <SelectItem value="title">{t("home.sortTitle")}</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
