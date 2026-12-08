import { useCallback, useMemo } from "react";
import { useToast } from "@/shared/contexts/useToast";
import { DEFAULT_COVER_COLOR } from "@/shared/notebook/coverColor";
import { FolderItem } from "@/shared/types/index";
import { getUserFacingErrorMessage } from "@/shared/utils/errorParser";
import { useCreateFolder, useDeleteFolder, useUpdateFolder } from "../services/foldersApi";
import { useUpdateNotebook } from "../services/notebooksApi";

interface UseFolderCRUDProps {
  isAuthenticated: boolean;
  user: any;
  onRequireAuth?: (message: string) => void;
}

export function useFolderCRUD({ isAuthenticated, user, onRequireAuth }: UseFolderCRUDProps) {
  const createFolder = useCreateFolder();
  const updateFolder = useUpdateFolder();
  const deleteFolder = useDeleteFolder();
  const updateNotebook = useUpdateNotebook();
  const { error: toastError } = useToast();

  const notifyError = useCallback(
    (error: unknown, fallback: string) => {
      console.error(fallback, error);
      toastError(getUserFacingErrorMessage(error, fallback));
    },
    [toastError]
  );

  const handleCreateFolder = useCallback(async () => {
    if (!isAuthenticated || !user) {
      onRequireAuth?.("Sign in to create a folder.");
      return;
    }

    try {
      await createFolder({
        name: "New Folder",
        color: DEFAULT_COVER_COLOR,
        icon: "Folder",
      });
    } catch (error) {
      notifyError(error, "Failed to create folder");
    }
  }, [isAuthenticated, user, createFolder, notifyError, onRequireAuth]);

  const handleUpdateFolder = useCallback(
    async (id: string, updates: Partial<FolderItem>) => {
      if (!isAuthenticated || !user) {
        onRequireAuth?.("Sign in to update folders.");
        return;
      }

      try {
        await updateFolder(id, {
          name: updates.name,
          description: updates.description,
          color: updates.color,
          icon: updates.icon,
        });
      } catch (error) {
        notifyError(error, "Failed to update folder");
      }
    },
    [isAuthenticated, user, updateFolder, notifyError, onRequireAuth]
  );

  const handleDeleteFolder = useCallback(
    async (id: string) => {
      if (!isAuthenticated || !user) {
        onRequireAuth?.("Sign in to delete folders.");
        return;
      }

      try {
        await deleteFolder(id);
      } catch (error) {
        notifyError(error, "Failed to delete folder");
      }
    },
    [isAuthenticated, user, deleteFolder, notifyError, onRequireAuth]
  );

  const handleMoveNotebookToFolder = useCallback(
    async (notebookId: string, folderId: string | null) => {
      if (!isAuthenticated || !user) {
        onRequireAuth?.("Sign in to move notebooks.");
        return;
      }

      try {
        await updateNotebook(notebookId, { folderId });
      } catch (error) {
        notifyError(error, "Failed to move notebook");
      }
    },
    [isAuthenticated, user, updateNotebook, notifyError, onRequireAuth]
  );

  return useMemo(
    () => ({
      handleCreateFolder,
      handleUpdateFolder,
      handleDeleteFolder,
      handleMoveNotebookToFolder,
    }),
    [handleCreateFolder, handleUpdateFolder, handleDeleteFolder, handleMoveNotebookToFolder]
  );
}
