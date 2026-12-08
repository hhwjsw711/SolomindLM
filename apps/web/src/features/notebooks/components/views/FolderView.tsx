import { ArrowLeft, Plus } from "lucide-react";
import React, { useMemo, useState } from "react";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/shared/components/ui/empty";
import { useI18n } from "@/shared/i18n/useI18n";
import { isUnauthenticatedError } from "@/shared/utils/errorParser";
import { useNotebookHandlers, useNotebookSorting } from "../../hooks";
import { useFolderNotebooks } from "../../services/foldersApi";
import { useCreateNotebook } from "../../services/notebooksApi";
import { useNotebookContext } from "../../useNotebookContext";
import { NotebookCard } from "../cards/NotebookCard";
import { CardGrid, CardGridItem, type ViewMode } from "../home/CardGrid";
import { GridSkeleton } from "../home/GridSkeleton";
import { ViewControls } from "../home/ViewControls";
import { ListHeader } from "../ListHeader";
import { CustomizeNotebookModal, MoveToFolderModal } from "../modals";

interface FolderViewProps {
  folderId: string;
  viewMode: ViewMode;
}

export const FolderView: React.FC<FolderViewProps> = ({ folderId, viewMode: initialViewMode }) => {
  const ctx = useNotebookContext();
  const onBack = ctx.folderBack;
  const onSelectNotebook = ctx.selectNotebook;
  const onUpdateNotebook = ctx.updateNotebook;
  const onDeleteNotebook = ctx.deleteNotebook;
  const onMoveNotebookToFolder = ctx.moveNotebookToFolder;
  const folders = ctx.folders;
  const onRequireAuth = ctx.onRequireAuth;

  const [viewMode, setViewMode] = useState<ViewMode>(initialViewMode);

  // Use Convex hooks - undefined means loading, empty array means no results
  const folderNotebooks = useFolderNotebooks(folderId);
  const createNotebook = useCreateNotebook();

  // Find folder from props - use useMemo to avoid recalculating
  const folder = useMemo(() => {
    if (folders.length > 0) {
      return folders.find((f) => f.id === folderId) || null;
    }
    return null;
  }, [folders, folderId]);

  // Custom hooks for state and handlers
  const notebookHandlers = useNotebookHandlers({
    notebooks: folderNotebooks ?? [],
    onUpdateNotebook,
    onDeleteNotebook,
  });

  const { t } = useI18n();
  const { sortOption, setSortOption, getSortedNotebooks } = useNotebookSorting();

  // Sort notebooks based on current sort option
  const sortedNotebooks = getSortedNotebooks(folderNotebooks ?? []);

  // Handler for deleting notebooks in folder view
  const handleDeleteNotebook = async (notebookId: string) => {
    // Call the parent's delete handler
    await onDeleteNotebook(notebookId);
    // Note: Convex hooks will auto-update, but App.tsx handles navigation
  };

  const handleMoveNotebook = async (notebookId: string, targetFolderId: string | null) => {
    await onMoveNotebookToFolder(notebookId, targetFolderId);
    // Optimistic updates handle the UI update automatically
    notebookHandlers.closeMoveToFolder();
  };

  // Loading state
  if (folderNotebooks === undefined || ctx.notebooksLoading) {
    return (
      <div className="flex-1 overflow-y-auto bg-background px-4 pt-6 pb-20 sm:px-6 md:px-10 md:pt-10">
        <div className="mx-auto flex max-w-400 flex-col gap-6">
          <div className="-ml-2.5 self-start">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft />
              {t("folder.back")}
            </Button>
          </div>
          <GridSkeleton />
        </div>
      </div>
    );
  }

  // Error/Not found state
  if (!folder) {
    return (
      <div className="flex-1 overflow-y-auto bg-background px-4 pt-6 sm:px-6 md:px-10 md:pt-10">
        <div className="mx-auto flex max-w-400 flex-col gap-6">
          <div className="-ml-2.5 self-start">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft />
              {t("folder.back")}
            </Button>
          </div>
          <Alert variant="destructive">
            <AlertDescription>{t("folder.notFound")}</AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background px-4 pt-6 pb-20 sm:px-6 md:px-10 md:pt-10">
      <div className="mx-auto flex max-w-400 flex-col gap-6">
        <header className="flex flex-col gap-2">
          {/* Back sits above the title like a breadcrumb; the negative margin lines its arrow up
              with the title's left edge. */}
          <div className="-ml-2.5 self-start">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft />
              {t("folder.back")}
            </Button>
          </div>
          {/* One row on wider screens: title, then view controls and New notebook on the right.
              On phones the view controls wrap onto their own row below. */}
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="min-w-0 flex-1 truncate font-display text-xl font-bold text-foreground sm:text-3xl">
              {folder.name}
            </h1>
            <div className="order-last w-full sm:order-none sm:w-auto">
              <ViewControls
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                sortOption={sortOption}
                onSortChange={setSortOption}
              />
            </div>
            <Button onClick={notebookHandlers.openCreateNotebook}>
              <Plus />
              {t("folder.newNotebook")}
            </Button>
          </div>
        </header>

        {sortedNotebooks.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>{t("folder.emptyTitle")}</EmptyTitle>
              <EmptyDescription>{t("folder.emptyDescription")}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <>
            {viewMode === "list" && <ListHeader />}
            <CardGrid viewMode={viewMode}>
              {sortedNotebooks.map((nb, i) => (
                <CardGridItem key={nb.id} index={i}>
                  <NotebookCard
                    notebook={nb}
                    viewMode={viewMode}
                    onSelectNotebook={onSelectNotebook}
                    onOpenCustomize={() => notebookHandlers.openCustomize(nb.id)}
                    onOpenMoveToFolder={() => notebookHandlers.openMoveToFolder(nb.id)}
                    onDeleteNotebook={handleDeleteNotebook}
                  />
                </CardGridItem>
              ))}
            </CardGrid>
          </>
        )}
      </div>

      {/* CUSTOMIZE NOTEBOOK MODAL */}
      {(notebookHandlers.customizingId || notebookHandlers.isCreatingNotebook) && (
        <CustomizeNotebookModal
          notebook={
            notebookHandlers.isCreatingNotebook
              ? undefined
              : sortedNotebooks.find((n) => n.id === notebookHandlers.customizingId)
          }
          onClose={notebookHandlers.closeCustomize}
          onSave={async (data) => {
            if (notebookHandlers.isCreatingNotebook) {
              try {
                // Create notebook using hook
                await createNotebook({
                  title: data.title,
                  coverColor: data.coverColor,
                  icon: data.icon,
                  folderId: folderId,
                });
                notebookHandlers.closeCustomize();
                // Optimistic updates handle the UI update automatically
              } catch (error) {
                console.error("Failed to create notebook:", error);
                if (isUnauthenticatedError(error)) {
                  notebookHandlers.closeCustomize();
                  onRequireAuth(t("folder.signInToCreate"));
                  return;
                }
                // Anything else is reported by the dialog.
                throw error;
              }
            } else {
              await onUpdateNotebook(notebookHandlers.customizingId!, data);
              notebookHandlers.closeCustomize();
              // Optimistic updates handle the UI update automatically
            }
          }}
        />
      )}

      {/* MOVE TO FOLDER MODAL */}
      {notebookHandlers.movingNotebookId && (
        <MoveToFolderModal
          notebookId={notebookHandlers.movingNotebookId}
          folders={folders}
          onClose={notebookHandlers.closeMoveToFolder}
          onMove={handleMoveNotebook}
        />
      )}
    </div>
  );
};
