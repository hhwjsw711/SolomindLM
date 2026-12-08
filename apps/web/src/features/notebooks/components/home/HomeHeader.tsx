import { TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { useI18n } from "@/shared/i18n/useI18n";
import type { SortOption } from "../../hooks/useNotebookSorting";
import type { ViewMode } from "./CardGrid";
import { CreateMenuButton } from "./CreateMenuButton";
import { ViewControls } from "./ViewControls";

export type HomeTab = "all" | "mine" | "public";

interface HomeHeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sortOption: SortOption;
  onSortChange: (option: SortOption) => void;
  onCreateNotebook: () => void;
  onCreateFolder: () => void;
}

export function HomeHeader(props: HomeHeaderProps) {
  const { t } = useI18n();
  return (
    <header className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-xl font-bold text-foreground sm:text-3xl">
          {t("home.title")}
        </h1>
        <CreateMenuButton
          onCreateNotebook={props.onCreateNotebook}
          onCreateFolder={props.onCreateFolder}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TabsList>
          <TabsTrigger value="all">{t("home.tab.all")}</TabsTrigger>
          <TabsTrigger value="mine">{t("home.tab.mine")}</TabsTrigger>
          <TabsTrigger value="public">{t("home.tab.public")}</TabsTrigger>
        </TabsList>
        <ViewControls
          viewMode={props.viewMode}
          onViewModeChange={props.onViewModeChange}
          sortOption={props.sortOption}
          onSortChange={props.onSortChange}
        />
      </div>
    </header>
  );
}
