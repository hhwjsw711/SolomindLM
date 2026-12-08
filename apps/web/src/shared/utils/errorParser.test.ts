import { ConvexError } from "convex/values";
import { describe, expect, it } from "vitest";
import { getServiceErrorMessage, parseAppError, parseServiceError } from "./errorParser";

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
