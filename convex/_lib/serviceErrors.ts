import { ConvexError, type Value } from "convex/values";
import { ExternalServiceError, InputValidationError, StorageError } from "./errors";

export type EndpointErrorCode =
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "BAD_REQUEST"
  | "CONFLICT"
  | "INTERNAL_ERROR";

export type EndpointErrorData = {
  code: EndpointErrorCode;
  message: string;
  field?: string;
};

/**
 * Structured boundary errors safe to throw from public Convex queries, mutations, and actions.
 * Convex preserves `ConvexError.data` across the wire instead of redacting to "Server Error".
 */
export function unauthenticatedError(message = "Unauthenticated"): ConvexError<EndpointErrorData> {
  return new ConvexError({ code: "UNAUTHENTICATED", message });
}

export function forbiddenError(message = "Access denied"): ConvexError<EndpointErrorData> {
  return new ConvexError({ code: "FORBIDDEN", message });
}

export function notFoundError(message = "Not found"): ConvexError<EndpointErrorData> {
  return new ConvexError({ code: "NOT_FOUND", message });
}

export function badRequestError(message: string, field?: string): ConvexError<EndpointErrorData> {
  return new ConvexError(
    field ? { code: "BAD_REQUEST", message, field } : { code: "BAD_REQUEST", message }
  );
}

export function conflictError(message: string): ConvexError<EndpointErrorData> {
  return new ConvexError({ code: "CONFLICT", message });
}

export function internalServerError(
  message = "Internal server error"
): ConvexError<EndpointErrorData> {
  return new ConvexError({ code: "INTERNAL_ERROR", message });
}

/**
 * Map structured service errors to ConvexError for public API boundaries.
 * ConvexError constructor accepts a single serializable `data` payload.
 */
export function toConvexError(err: unknown): ConvexError<Value> {
  if (err instanceof ConvexError) {
    return err;
  }
  if (err instanceof ExternalServiceError) {
    return new ConvexError(err.data);
  }
  if (err instanceof StorageError) {
    return new ConvexError(err.data);
  }
  if (err instanceof InputValidationError) {
    return new ConvexError(err.data);
  }
  if (err instanceof Error) {
    throw err;
  }
  throw new Error(String(err));
}

export function isStructuredServiceError(
  err: unknown
): err is ExternalServiceError | StorageError | InputValidationError {
  return (
    err instanceof ExternalServiceError ||
    err instanceof StorageError ||
    err instanceof InputValidationError
  );
}
