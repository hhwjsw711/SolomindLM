import { ConvexError } from "convex/values";
import { describe, expect, it } from "vitest";
import { ExternalServiceError, InputValidationError, StorageError } from "./errors";
import {
  badRequestError,
  conflictError,
  forbiddenError,
  internalServerError,
  notFoundError,
  toConvexError,
  unauthenticatedError,
} from "./serviceErrors";

describe("serviceErrors boundary helpers", () => {
  it("constructs typed ConvexError payloads for each endpoint error code", () => {
    expect(unauthenticatedError().data).toEqual({
      code: "UNAUTHENTICATED",
      message: "Unauthenticated",
    });
    expect(forbiddenError("Admins only").data).toEqual({
      code: "FORBIDDEN",
      message: "Admins only",
    });
    expect(notFoundError("Notebook not found").data).toEqual({
      code: "NOT_FOUND",
      message: "Notebook not found",
    });
    expect(badRequestError("Invalid title", "title").data).toEqual({
      code: "BAD_REQUEST",
      message: "Invalid title",
      field: "title",
    });
    expect(badRequestError("Invalid link").data).toEqual({
      code: "BAD_REQUEST",
      message: "Invalid link",
    });
    expect(conflictError("Already exists").data).toEqual({
      code: "CONFLICT",
      message: "Already exists",
    });
    expect(internalServerError("Stripe misconfigured").data).toEqual({
      code: "INTERNAL_ERROR",
      message: "Stripe misconfigured",
    });
  });

  it("passes through existing ConvexError instances in toConvexError", () => {
    const existing = notFoundError("Notebook not found");
    expect(toConvexError(existing)).toBe(existing);
    expect(toConvexError(existing)).toBeInstanceOf(ConvexError);
  });

  it("maps ExternalServiceError, StorageError, and InputValidationError", () => {
    expect(
      toConvexError(new ExternalServiceError("stripe", "down", { statusCode: 503 })).data
    ).toMatchObject({
      type: "EXTERNAL_SERVICE_ERROR",
      service: "stripe",
      retryable: true,
    });
    expect(toConvexError(new StorageError("put", "quota exceeded")).data).toMatchObject({
      type: "STORAGE_ERROR",
      operation: "put",
    });
    expect(toConvexError(new InputValidationError("bad field", { field: "name" })).data).toEqual({
      type: "INPUT_VALIDATION_ERROR",
      field: "name",
      detail: "bad field",
    });
  });
});
