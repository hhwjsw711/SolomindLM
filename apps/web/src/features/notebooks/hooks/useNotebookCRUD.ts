import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/shared/contexts/useToast";
import { useLimitErrorToast } from "@/shared/hooks/useLimitErrorToast";
import { DEFAULT_COVER_COLOR } from "@/shared/notebook/coverColor";
import { DEFAULT_NOTEBOOK_ICON } from "@/shared/notebook/notebookIcons";
import { NotebookItem } from "@/shared/types/index";
import { getUserFacingErrorMessage } from "@/shared/utils/errorParser";
import { isNativeShell } from "@/utils/platformDetection";
import { useCreateNotebook, useDeleteNotebook, useUpdateNotebook } from "../services/notebooksApi";

interface UseNotebookCRUDProps {
  isAuthenticated: boolean;
  user: any;
  activeNotebookId: string | null;
  setNotebookTitle: (title: string) => void;
  onRequireAuth?: (message: string) => void;
}

export function useNotebookCRUD({
  isAuthenticated,
  user,
  activeNotebookId,
  setNotebookTitle,
  onRequireAuth,
}: UseNotebookCRUDProps) {
  const navigate = useNavigate();
  const createNotebook = useCreateNotebook();
  const updateNotebook = useUpdateNotebook();
  const deleteNotebook = useDeleteNotebook();
  const { handleLimitError } = useLimitErrorToast();
  const { error: toastError } = useToast();

  const notifyError = useCallback(
    (error: unknown, fallback: string) => {
      console.error(fallback, error);
      toastError(getUserFacingErrorMessage(error, fallback));
    },
    [toastError]
  );

  const handleCreateNotebook = useCallback(async () => {
    if (!isAuthenticated || !user) {
      onRequireAuth?.("Sign in to create a notebook.");
      return;
    }

    try {
      const newNotebook = await createNotebook({
        title: "Untitled Notebook",
        coverColor: DEFAULT_COVER_COLOR,
        icon: DEFAULT_NOTEBOOK_ICON,
      });
      navigate(`/notebook/${newNotebook.id}`);
    } catch (error) {
      console.error("Failed to create notebook:", error);
      const handled = await handleLimitError(error);
      if (!handled.isLimitError) {
        notifyError(error, "Failed to create notebook");
      }
    }
  }, [
    isAuthenticated,
    user,
    createNotebook,
    navigate,
    handleLimitError,
    notifyError,
    onRequireAuth,
  ]);

  const handleUpdateNotebook = useCallback(
    async (id: string, updates: Partial<NotebookItem>) => {
      if (!isAuthenticated || !user) {
        onRequireAuth?.("Sign in to update notebooks.");
        return;
      }

      try {
        const updatePayload: any = {};
        if (updates.title !== undefined) updatePayload.title = updates.title;
        if (updates.coverColor !== undefined) updatePayload.coverColor = updates.coverColor;
        if (updates.icon !== undefined) updatePayload.icon = updates.icon;

        await updateNotebook(id, updatePayload);

        if (activeNotebookId === id && updates.title) {
          setNotebookTitle(updates.title);
        }
      } catch (error) {
        notifyError(error, "Failed to update notebook");
      }
    },
    [
      isAuthenticated,
      user,
      updateNotebook,
      activeNotebookId,
      setNotebookTitle,
      notifyError,
      onRequireAuth,
    ]
  );

  const handleDeleteNotebook = useCallback(
    async (id: string) => {
      if (!isAuthenticated || !user) {
        onRequireAuth?.("Sign in to delete notebooks.");
        return;
      }

      try {
        await deleteNotebook(id);
        if (activeNotebookId === id) {
          navigate(isNativeShell() ? "/home" : "/");
        }
      } catch (error) {
        notifyError(error, "Failed to delete notebook");
      }
    },
    [isAuthenticated, user, deleteNotebook, activeNotebookId, navigate, notifyError, onRequireAuth]
  );

  return useMemo(
    () => ({ handleCreateNotebook, handleUpdateNotebook, handleDeleteNotebook }),
    [handleCreateNotebook, handleUpdateNotebook, handleDeleteNotebook]
  );
}
