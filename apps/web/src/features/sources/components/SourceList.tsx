import { FileText, Plus, RefreshCw, Search, Trash2 } from "lucide-react";
import React from "react";
import { Button } from "@/shared/components/ui/button";
import { ButtonGroup } from "@/shared/components/ui/button-group";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/shared/components/ui/input-group";
import { ItemGroup } from "@/shared/components/ui/item";
import { Spinner } from "@/shared/components/ui/spinner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/tooltip";
import { useI18n } from "@/shared/i18n/useI18n";
import { Source } from "@/shared/types";
import { SourceListItem } from "./SourceListItem";

interface SourceListProps {
  sources: Source[];
  filteredSources: Source[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onToggleAll: () => void;
  onToggleSource: (id: string) => void;
  onViewSource: (id: string) => void;
  onDeleteSource: (id: string, title: string) => void;
  onRefreshSource: (id: string) => void;
  onFindFullText: (id: string) => void;
  onUploadPdf: (id: string) => void;
  onRenameSource: (id: string, newTitle: string) => void;
  allSelected: boolean;
  renamingId: string | null;
  renameValue: string;
  onRenameChange: (value: string) => void;
  openMenuId: string | null;
  onMenuOpenChange: (id: string, open: boolean) => void;
  onRenameCancel: () => void;
  onStartRename: (sourceId: string) => void;
  onAddSource: () => void;
  onDiscoverClick: () => void;
  selectedCount: number;
  onDeleteSelected: () => void;
  onRefreshAll: () => void;
  canRefreshAll: boolean;
  isRefreshing: boolean;
  /** Viewer of a public notebook: only search and selection for chat are offered. */
  readOnly?: boolean;
}

export const SourceList: React.FC<SourceListProps> = ({
  sources,
  filteredSources,
  searchQuery,
  onSearchChange,
  onToggleAll,
  onToggleSource,
  onViewSource,
  onDeleteSource,
  onRefreshSource,
  onFindFullText,
  onUploadPdf,
  onRenameSource,
  allSelected,
  renamingId,
  renameValue,
  onRenameChange,
  openMenuId,
  onMenuOpenChange,
  onRenameCancel,
  onStartRename,
  onAddSource,
  onDiscoverClick,
  selectedCount,
  onDeleteSelected,
  onRefreshAll,
  canRefreshAll,
  isRefreshing,
  readOnly = false,
}) => {
  const { t } = useI18n();
  const handleRenameSubmit = (id: string, newTitle: string) => {
    if (newTitle.trim()) {
      onRenameSource(id, newTitle.trim());
    }
  };

  return (
    <div className="flex flex-col gap-3 p-3">
      {sources.length > 0 && (
        <>
          {!readOnly && (
            <div className="flex items-center gap-2">
              <Button
                className="flex-1"
                onClick={onAddSource}
                title={t("sources.addSourceTitle")}
                data-onboarding="add-source-button"
              >
                <Plus />
                {t("sources.addSource")}
              </Button>
              <ButtonGroup variant="tray" aria-label={t("sources.actions")}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={t("sources.discover")}
                      onClick={onDiscoverClick}
                    >
                      <Search />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{t("sources.discover")}</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="inline-flex">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={t("sources.refreshAll")}
                        onClick={onRefreshAll}
                        disabled={!canRefreshAll || isRefreshing}
                      >
                        {isRefreshing ? <Spinner /> : <RefreshCw />}
                      </Button>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{t("sources.refreshTooltip")}</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="inline-flex">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={t("sources.deleteSelected")}
                        onClick={onDeleteSelected}
                        disabled={selectedCount === 0}
                      >
                        <Trash2 />
                      </Button>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{t("sources.deleteSelected")}</TooltipContent>
                </Tooltip>
              </ButtonGroup>
            </div>
          )}

          <InputGroup>
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              aria-label={t("sources.searchAria")}
              placeholder={t("sources.searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </InputGroup>
        </>
      )}

      {sources.length > 0 && (
        <div className="flex items-center justify-between font-sans text-xs text-muted-foreground">
          <span>
            {t("sources.selectedCount", { selected: selectedCount, total: sources.length })}
          </span>
          {filteredSources.length > 0 && (
            <Button variant="ghost" size="xs" onClick={onToggleAll}>
              {allSelected ? t("sources.deselectAll") : t("sources.selectAll")}
            </Button>
          )}
        </div>
      )}

      {sources.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileText />
            </EmptyMedia>
            <EmptyTitle>
              {readOnly ? t("sources.emptyReadOnlyTitle") : t("sources.emptyTitle")}
            </EmptyTitle>
            <EmptyDescription>
              {readOnly ? t("sources.emptyReadOnlyDescription") : t("sources.emptyDescription")}
            </EmptyDescription>
          </EmptyHeader>
          {!readOnly && (
            <EmptyContent>
              <Button
                onClick={onAddSource}
                title={t("sources.addSourceTitle")}
                data-onboarding="add-source-button"
              >
                <Plus />
                {t("sources.addSource")}
              </Button>
            </EmptyContent>
          )}
        </Empty>
      ) : filteredSources.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          {t("sources.noSearchMatch")}
        </p>
      ) : (
        <ItemGroup variant="grouped">
          {filteredSources.map((source) => (
            <SourceListItem
              key={source.id}
              source={source}
              isRenaming={renamingId === source.id}
              renameValue={renameValue}
              onRenameChange={onRenameChange}
              onRenameSubmit={handleRenameSubmit}
              onRenameCancel={onRenameCancel}
              onToggle={onToggleSource}
              onView={onViewSource}
              onDelete={onDeleteSource}
              onMenuOpenChange={onMenuOpenChange}
              onStartRename={onStartRename}
              isMenuOpen={openMenuId === source.id}
              onRefreshSource={onRefreshSource}
              onFindFullText={onFindFullText}
              onUploadPdf={onUploadPdf}
              readOnly={readOnly}
            />
          ))}
        </ItemGroup>
      )}
    </div>
  );
};
