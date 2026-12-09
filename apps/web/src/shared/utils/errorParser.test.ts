import { type DailyFeature, PRO_FEATURE_LIMITS } from "@convex/_lib/errors";
import { ConvexError } from "convex/values";
import { describe, expect, it } from "vitest";
import { translate } from "@/shared/i18n/translate";
import {
  getServiceErrorMessage,
  getUpgradeMessage,
  getUserFacingErrorMessage,
  isUnauthenticatedError,
  parseAppError,
  parseServiceError,
} from "./errorParser";

describe("errorParser structured endpoint errors", () => {
  it("parses typed EndpointErrorData from ConvexError", () => {
    const err = new ConvexError({
      code: "NOT_FOUND",
      message: "Notebook not found",
    });

    const parsed = parseServiceError(err);
    expect(parsed).toEqual({
      kind: "endpoint",
      code: "NOT_FOUND",
      message: "Notebook not found",
      field: undefined,
    });
    expect(getServiceErrorMessage(parsed!)).toBe("Notebook not found");
  });

  it("preserves optional field on BAD_REQUEST endpoint errors", () => {
    const err = new ConvexError({
      code: "BAD_REQUEST",
      message: "Title cannot be empty",
      field: "title",
    });

    const parsed = parseServiceError(err);
    expect(parsed).toEqual({
      kind: "endpoint",
      code: "BAD_REQUEST",
      message: "Title cannot be empty",
      field: "title",
    });
    expect(getServiceErrorMessage(parsed!)).toBe("Title cannot be empty");
  });

  it("parses endpoint errors through parseAppError when not a limit error", () => {
    const err = new ConvexError({
      code: "FORBIDDEN",
      message: "You do not have permission to edit this notebook",
    });

    const parsed = parseAppError(err);
    expect(parsed).toEqual({
      kind: "endpoint",
      code: "FORBIDDEN",
      message: "You do not have permission to edit this notebook",
      field: undefined,
    });
  });

  it("keeps limit errors taking precedence in parseAppError", () => {
    const err = new ConvexError({
      code: "NOTEBOOK_LIMIT_REACHED",
      limitType: "notebook",
      limit: 5,
      current: 5,
      isPro: false,
    });

    const parsed = parseAppError(err);
    expect(parsed).toMatchObject({
      isLimitError: true,
      code: "NOTEBOOK_LIMIT_REACHED",
      limit: 5,
      current: 5,
    });
  });

  it("ignores unknown codes or non-object ConvexError payloads", () => {
    expect(
      parseServiceError(new ConvexError({ code: "UNKNOWN_CODE", message: "nope" }))
    ).toBeNull();
    expect(parseServiceError(new ConvexError("plain string"))).toBeNull();
    expect(parseServiceError(new Error("raw error"))).toBeNull();
  });
});

describe("getUserFacingErrorMessage", () => {
  it("extracts the exact message from structured endpoint ConvexErrors", () => {
    const err = new ConvexError({
      code: "FORBIDDEN",
      message: "You do not have permission to edit this notebook",
    });
    expect(getUserFacingErrorMessage(err, "Fallback")).toBe(
      "You do not have permission to edit this notebook"
    );
  });

  it("polishes generic UNAUTHENTICATED errors while preserving specific auth reasons", () => {
    expect(
      getUserFacingErrorMessage(
        new ConvexError({ code: "UNAUTHENTICATED", message: "Unauthenticated" }),
        "Fallback"
      )
    ).toBe("Please sign in to continue.");

    expect(
      getUserFacingErrorMessage(
        new ConvexError({ code: "UNAUTHENTICATED", message: "Not authenticated" }),
        "Fallback"
      )
    ).toBe("Please sign in to continue.");

    expect(
      getUserFacingErrorMessage(
        new ConvexError({
          code: "UNAUTHENTICATED",
          message: "Google sign-in is required to access Google Drive.",
        }),
        "Fallback"
      )
    ).toBe("Google sign-in is required to access Google Drive.");
  });

  it("formats limit and external service errors cleanly", () => {
    const limitErr = new ConvexError({
      code: "NOTEBOOK_LIMIT_REACHED",
      limitType: "notebook",
      limit: 5,
      current: 5,
      isPro: false,
    });
    expect(getUserFacingErrorMessage(limitErr, "Fallback")).toContain("5/5");

    const serviceErr = new ConvexError({
      type: "EXTERNAL_SERVICE_ERROR",
      service: "OpenAI",
      retryable: true,
    });
    expect(getUserFacingErrorMessage(serviceErr, "Fallback")).toBe(
      "OpenAI is temporarily unavailable. Try again."
    );
  });

  it("handles plain string ConvexErrors and wrapped Convex transport strings", () => {
    expect(getUserFacingErrorMessage(new ConvexError("Paper already exists"), "Fallback")).toBe(
      "Paper already exists"
    );

    const wrappedStructured = new Error(
      '[CONVEX M(notebooks:update)] [Request ID: abc123] Server Error\nUncaught ConvexError: {"code":"BAD_REQUEST","message":"Title cannot be empty"}\n  at handler (convex/notebooks.ts:42)\nCalled by client'
    );
    expect(getUserFacingErrorMessage(wrappedStructured, "Fallback")).toBe("Title cannot be empty");

    const wrappedRaw = new Error(
      "[CONVEX M(notebooks:update)] [Request ID: abc123] Server Error\nUncaught Error: Custom server message\n  at handler (convex/notebooks.ts:42)\nCalled by client"
    );
    expect(getUserFacingErrorMessage(wrappedRaw, "Fallback")).toBe("Custom server message");

    const opaqueServerError = new Error(
      "[CONVEX M(notebooks:update)] [Request ID: abc123] Server Error\nCalled by client"
    );
    expect(getUserFacingErrorMessage(opaqueServerError, "Failed to update notebook")).toBe(
      "Failed to update notebook"
    );
  });

  it("uses fallback for raw JS errors when fallbackOnRawError is set, while preserving structured errors", () => {
    expect(
      getUserFacingErrorMessage(new Error("boom"), "Could not save", { fallbackOnRawError: true })
    ).toBe("Could not save");
    expect(
      getUserFacingErrorMessage(
        new ConvexError({ code: "FORBIDDEN", message: "You cannot edit this item" }),
        "Could not save",
        { fallbackOnRawError: true }
      )
    ).toBe("You cannot edit this item");
    expect(
      getUserFacingErrorMessage(
        new Error(
          '[CONVEX M(foo:bar)] Server Error\nUncaught ConvexError: {"code":"NOT_FOUND","message":"Thread no longer exists"}'
        ),
        "Could not save",
        { fallbackOnRawError: true }
      )
    ).toBe("Thread no longer exists");
  });

  it("returns plain Error messages or fallback for empty/unknown errors", () => {
    expect(getUserFacingErrorMessage(new Error("Network offline"), "Fallback")).toBe(
      "Network offline"
    );
    expect(getUserFacingErrorMessage(new Error(""), "Fallback")).toBe("Fallback");
    expect(getUserFacingErrorMessage(null, "Fallback")).toBe("Fallback");
    expect(getUserFacingErrorMessage(undefined, "Fallback")).toBe("Fallback");
  });
});

describe("isUnauthenticatedError", () => {
  it("detects structured UNAUTHENTICATED ConvexErrors and legacy strings", () => {
    expect(
      isUnauthenticatedError(new ConvexError({ code: "UNAUTHENTICATED", message: "Please log in" }))
    ).toBe(true);
    expect(isUnauthenticatedError(new Error("Unauthenticated"))).toBe(true);
    expect(isUnauthenticatedError(new Error("Unauthorized access"))).toBe(true);
    expect(
      isUnauthenticatedError(new ConvexError({ code: "FORBIDDEN", message: "Not your notebook" }))
    ).toBe(false);
    expect(isUnauthenticatedError(new Error("Network error"))).toBe(false);
  });
});

describe("zh-CN upgrade messages", () => {
  it("avoids duplicated Chinese measure words for every daily feature limit", () => {
    const features = Object.keys(PRO_FEATURE_LIMITS) as DailyFeature[];

    for (const feature of features) {
      const msg = getUpgradeMessage(
        {
          isLimitError: true,
          code: "RATE_LIMIT_EXCEEDED",
          limitType: "daily",
          feature,
          current: 5,
          limit: 5,
          isPro: false,
        },
        "zh-CN"
      );
      expect(msg).not.toMatch(/次[次组个份篇]/);
      expect(msg).not.toContain("{{");
    }
  });

  it("localizes known storage operations in zh-CN service errors", () => {
    expect(
      getServiceErrorMessage(
        { kind: "storage", operation: "getUrl", detail: "Missing URL" },
        "zh-CN"
      )
    ).toBe("存储操作（获取文件链接）失败。");
    expect(getServiceErrorMessage({ kind: "storage", operation: "read" }, "zh-CN")).toBe(
      "存储操作（读取）失败。"
    );
    expect(getServiceErrorMessage({ kind: "storage", operation: "customOp" }, "zh-CN")).toBe(
      "存储操作（customOp）失败。"
    );
  });
  it("fixes zh-CN quota grammar without duplicated rolling word and with proper measure words", () => {
    const proDaily = getUpgradeMessage(
      {
        isLimitError: true,
        code: "RATE_LIMIT_EXCEEDED",
        limitType: "daily",
        feature: "chat",
        current: 200,
        limit: 200,
        isPro: true,
      },
      "zh-CN"
    );
    expect(proDaily).toContain("按滚动 24 小时窗口刷新");
    expect(proDaily).not.toContain("滚动刷新");

    const freeChat = getUpgradeMessage(
      {
        isLimitError: true,
        code: "RATE_LIMIT_EXCEEDED",
        limitType: "daily",
        feature: "chat",
        current: 30,
        limit: 30,
        isPro: false,
      },
      "zh-CN"
    );
    expect(freeChat).toContain("条对话消息");
    expect(freeChat).not.toContain("次对话消息");

    const freeLitReview = getUpgradeMessage(
      {
        isLimitError: true,
        code: "RATE_LIMIT_EXCEEDED",
        limitType: "daily",
        feature: "literatureReview",
        current: 2,
        limit: 2,
        isPro: false,
      },
      "zh-CN"
    );
    expect(freeLitReview).toContain("次文献综述");
    expect(
      translate("zh-CN", "error.upgrade.daily", {
        per: translate("zh-CN", "error.window.month.per"),
        rate: 10,
        feature: translate("zh-CN", "error.feature.literatureReview.many"),
      })
    ).toBe("升级 Pro 可享每 30 天 10 次文献综述。");
  });

  it("localizes BAD_REQUEST and CONFLICT endpoint errors in zh-CN", () => {
    expect(
      getServiceErrorMessage(
        { kind: "endpoint", code: "BAD_REQUEST", message: "Title cannot be empty" },
        "zh-CN"
      )
    ).toBe("标题不能为空");
    expect(
      getServiceErrorMessage(
        { kind: "endpoint", code: "BAD_REQUEST", message: "Some unknown server detail" },
        "zh-CN"
      )
    ).toBe("请求无效，请检查输入后重试。");
    expect(
      getServiceErrorMessage(
        { kind: "endpoint", code: "CONFLICT", message: "Already public" },
        "zh-CN"
      )
    ).toBe("该提示词已公开");
    expect(
      getServiceErrorMessage(
        { kind: "endpoint", code: "CONFLICT", message: "Unknown conflict" },
        "zh-CN"
      )
    ).toBe("操作与当前状态冲突，请刷新后重试。");
  });
});
