// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { ConvexError } from "convex/values";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_COVER_COLOR } from "@/shared/notebook/coverColor";

const mockNavigate = vi.fn();
const mockCreateNotebook = vi.fn();
const mockUpdateNotebook = vi.fn();
const mockDeleteNotebook = vi.fn();
const mockHandleLimitError = vi.fn();
const mockToastError = vi.fn();

vi.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

vi.mock("../services/notebooksApi", () => ({
  useCreateNotebook: () => mockCreateNotebook,
  useUpdateNotebook: () => mockUpdateNotebook,
  useDeleteNotebook: () => mockDeleteNotebook,
}));

vi.mock("@/shared/hooks/useLimitErrorToast", () => ({
  useLimitErrorToast: () => ({ handleLimitError: mockHandleLimitError }),
}));

vi.mock("@/shared/contexts/useToast", () => ({
  useToast: () => ({ error: mockToastError }),
}));

vi.mock("@/utils/platformDetection", () => ({
  isNativeShell: () => false,
}));

const { useNotebookCRUD } = await import("./useNotebookCRUD");

describe("useNotebookCRUD", () => {
  const setNotebookTitle = vi.fn();
  const onRequireAuth = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    mockCreateNotebook.mockResolvedValue({ id: "nb-new" });
    mockUpdateNotebook.mockResolvedValue(undefined);
    mockDeleteNotebook.mockResolvedValue(undefined);
    mockHandleLimitError.mockResolvedValue({ isLimitError: false });
  });

  it("calls onRequireAuth when creating while unauthenticated", async () => {
    const { result } = renderHook(() =>
      useNotebookCRUD({
        isAuthenticated: false,
        user: null,
        activeNotebookId: null,
        setNotebookTitle,
        onRequireAuth,
      })
    );

    await act(async () => {
      await result.current.handleCreateNotebook();
    });

    expect(onRequireAuth).toHaveBeenCalledWith("Sign in to create a notebook.");
    expect(mockCreateNotebook).not.toHaveBeenCalled();
  });

  it("creates notebook and navigates when authenticated", async () => {
    const { result } = renderHook(() =>
      useNotebookCRUD({
        isAuthenticated: true,
        user: { id: "u1" },
        activeNotebookId: null,
        setNotebookTitle,
      })
    );

    await act(async () => {
      await result.current.handleCreateNotebook();
    });

    expect(mockCreateNotebook).toHaveBeenCalledWith({
      title: "Untitled Notebook",
      coverColor: DEFAULT_COVER_COLOR,
      icon: "Book",
    });
    expect(mockNavigate).toHaveBeenCalledWith("/notebook/nb-new");
  });

  it("updates title and syncs active notebook title", async () => {
    const { result } = renderHook(() =>
      useNotebookCRUD({
        isAuthenticated: true,
        user: { id: "u1" },
        activeNotebookId: "nb-1",
        setNotebookTitle,
      })
    );

    await act(async () => {
      await result.current.handleUpdateNotebook("nb-1", { title: "Renamed" });
    });

    expect(mockUpdateNotebook).toHaveBeenCalledWith("nb-1", { title: "Renamed" });
    expect(setNotebookTitle).toHaveBeenCalledWith("Renamed");
  });

  it("returns the same object across rerenders with unchanged inputs", () => {
    const user = { id: "u1" };
    const { result, rerender } = renderHook(() =>
      useNotebookCRUD({
        isAuthenticated: true,
        user,
        activeNotebookId: "nb-1",
        setNotebookTitle,
        onRequireAuth,
      })
    );
    const first = result.current;
    rerender();

    expect(result.current).toBe(first);
  });

  it("returns a new object when an input its handlers use changes", () => {
    const user = { id: "u1" };
    const { result, rerender } = renderHook(
      ({ activeNotebookId }: { activeNotebookId: string | null }) =>
        useNotebookCRUD({
          isAuthenticated: true,
          user,
          activeNotebookId,
          setNotebookTitle,
          onRequireAuth,
        }),
      { initialProps: { activeNotebookId: "nb-1" as string | null } }
    );
    const first = result.current;
    rerender({ activeNotebookId: "nb-2" });

    expect(result.current).not.toBe(first);
    expect(result.current.handleCreateNotebook).toBe(first.handleCreateNotebook);
  });

  it("deletes notebook and navigates home when active", async () => {
    const { result } = renderHook(() =>
      useNotebookCRUD({
        isAuthenticated: true,
        user: { id: "u1" },
        activeNotebookId: "nb-1",
        setNotebookTitle,
      })
    );

    await act(async () => {
      await result.current.handleDeleteNotebook("nb-1");
    });

    expect(mockDeleteNotebook).toHaveBeenCalledWith("nb-1");
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  it("shows an in-app toast instead of alert when updating a notebook fails", async () => {
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    mockUpdateNotebook.mockRejectedValueOnce(
      new ConvexError({ code: "FORBIDDEN", message: "You cannot rename this notebook" })
    );
    const { result } = renderHook(() =>
      useNotebookCRUD({
        isAuthenticated: true,
        user: { id: "u1" },
        activeNotebookId: "nb-1",
        setNotebookTitle,
      })
    );

    await act(async () => {
      await result.current.handleUpdateNotebook("nb-1", { title: "New Title" });
    });

    expect(mockToastError).toHaveBeenCalledWith("You cannot rename this notebook");
    expect(alertSpy).not.toHaveBeenCalled();
    alertSpy.mockRestore();
  });
});
