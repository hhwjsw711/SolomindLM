import { ConvexError } from "convex/values";

type FileUploadErrorCode =
  | "CAMERA_PERMISSION_DENIED"
  | "PHOTO_LIBRARY_PERMISSION_DENIED"
  | "FILE_READ_FAILED"
  | "STORAGE_UPLOAD_FAILED"
  | "STORAGE_INVALID_RESPONSE";

type UploadErrorCopy = {
  title: string;
  message: string;
};

const FILE_UPLOAD_ERROR_COPY: Record<FileUploadErrorCode, UploadErrorCopy> = {
  CAMERA_PERMISSION_DENIED: {
    title: "Camera access needed",
    message: "Allow camera access in your device settings to take a photo.",
  },
  PHOTO_LIBRARY_PERMISSION_DENIED: {
    title: "Photo library access needed",
    message: "Allow photo access in your device settings to choose an image.",
  },
  FILE_READ_FAILED: {
    title: "Couldn't read file",
    message: "We couldn't read that file from your device. Try choosing it again.",
  },
  STORAGE_UPLOAD_FAILED: {
    title: "Upload failed",
    message: "Couldn't upload your file right now. Check your internet connection and try again.",
  },
  STORAGE_INVALID_RESPONSE: {
    title: "Upload failed",
    message: "The server returned an unexpected response while uploading. Please try again.",
  },
};

const DEFAULT_UPLOAD_ERROR: UploadErrorCopy = {
  title: "Upload failed",
  message: "Couldn't upload your file right now. Please try again.",
};

const SIGN_IN_REQUIRED_ERROR: UploadErrorCopy = {
  title: "Sign in required",
  message: "Your session expired. Open the Home tab to sign in again, then try uploading.",
};

const CONNECTION_ISSUE_ERROR: UploadErrorCopy = {
  title: "Connection issue",
  message: "Couldn't reach Better Memory. Check your internet connection and try again.",
};

const ENDPOINT_ERROR_CODES = new Set([
  "UNAUTHENTICATED",
  "FORBIDDEN",
  "NOT_FOUND",
  "BAD_REQUEST",
  "CONFLICT",
  "INTERNAL_ERROR",
]);

const LIMIT_ERROR_CODES = new Set([
  "NOTEBOOK_LIMIT_REACHED",
  "SOURCE_LIMIT_REACHED",
  "DAILY_LIMIT_REACHED",
  "FEATURE_REQUIRES_PRO",
  "CONCURRENT_RUN_LIMIT_REACHED",
  "RETRY_LIMIT_REACHED",
]);

export class FileUploadError extends Error {
  readonly code: FileUploadErrorCode;

  constructor(code: FileUploadErrorCode) {
    super(FILE_UPLOAD_ERROR_COPY[code].message);
    this.name = "FileUploadError";
    this.code = code;
  }
}

function tryExtractConvexPayloadFromMessage(message: string): unknown | null {
  const match = message.match(
    /Uncaught ConvexError:\s*([\s\S]*?)(?:\r?\n\s*(?:at\s+|Called by client)|$)/
  );
  if (!match) return null;
  const rawPayload = match[1]?.trim();
  if (!rawPayload) return null;
  try {
    return JSON.parse(rawPayload);
  } catch {
    return rawPayload;
  }
}

function copyFromStructuredData(data: unknown): UploadErrorCopy | null {
  if (typeof data === "string") {
    const trimmed = data.trim();
    if (!trimmed) return null;
    if (/\b(unauthenticated|not authenticated|unauthorized)\b/i.test(trimmed)) {
      return SIGN_IN_REQUIRED_ERROR;
    }
    return { title: "Upload failed", message: trimmed };
  }

  if (!data || typeof data !== "object") {
    return null;
  }

  const record = data as Record<string, unknown>;
  const code = typeof record.code === "string" ? record.code : undefined;
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (
    (code && LIMIT_ERROR_CODES.has(code)) ||
    (typeof record.limitType === "string" && message.length > 0)
  ) {
    if (code === "SOURCE_LIMIT_REACHED" || record.limitType === "source") {
      return {
        title: "Source limit reached",
        message: message || "This notebook has reached its source limit.",
      };
    }
    if (code === "FEATURE_REQUIRES_PRO" || record.limitType === "plan") {
      return {
        title: "Pro plan required",
        message: message || "This feature requires Better Memory Pro.",
      };
    }
    return {
      title: "Limit reached",
      message: message || "You've reached your current plan limit.",
    };
  }

  if (code && ENDPOINT_ERROR_CODES.has(code)) {
    switch (code) {
      case "UNAUTHENTICATED":
        return SIGN_IN_REQUIRED_ERROR;
      case "FORBIDDEN":
        return {
          title: "Upload not allowed",
          message: message || "You don't have permission to add sources to this notebook.",
        };
      case "NOT_FOUND":
        return {
          title: "Notebook not found",
          message: message || "This notebook could not be found.",
        };
      default:
        return {
          title: "Upload failed",
          message: message || DEFAULT_UPLOAD_ERROR.message,
        };
    }
  }

  const type = typeof record.type === "string" ? record.type : undefined;
  const detail = typeof record.detail === "string" ? record.detail.trim() : "";

  if (type === "STORAGE_ERROR") {
    return {
      title: "Upload failed",
      message: detail || FILE_UPLOAD_ERROR_COPY.STORAGE_UPLOAD_FAILED.message,
    };
  }
  if (type === "EXTERNAL_SERVICE_ERROR") {
    return {
      title: "Service unavailable",
      message: detail || "Better Memory is temporarily unavailable. Try again in a moment.",
    };
  }
  if (type === "INPUT_VALIDATION_ERROR") {
    return {
      title: "Invalid file",
      message: detail || "This file couldn't be accepted. Check the file and try again.",
    };
  }

  return null;
}

function copyFromRawMessage(rawMessage: string): UploadErrorCopy | null {
  const embedded = tryExtractConvexPayloadFromMessage(rawMessage);
  if (embedded !== null) {
    const structured = copyFromStructuredData(embedded);
    if (structured) return structured;
  }

  if (/camera permission/i.test(rawMessage)) {
    return FILE_UPLOAD_ERROR_COPY.CAMERA_PERMISSION_DENIED;
  }
  if (/(?:photo|media) library permission/i.test(rawMessage)) {
    return FILE_UPLOAD_ERROR_COPY.PHOTO_LIBRARY_PERMISSION_DENIED;
  }
  if (/\b(unauthenticated|not authenticated|unauthorized)\b/i.test(rawMessage)) {
    return SIGN_IN_REQUIRED_ERROR;
  }
  if (
    /network request failed|failed to fetch|load failed|network error|timed? ?out|econnrefused|offline/i.test(
      rawMessage
    )
  ) {
    return CONNECTION_ISSUE_ERROR;
  }

  return null;
}

export function getUploadErrorCopy(error: unknown): UploadErrorCopy {
  if (error instanceof FileUploadError) {
    return FILE_UPLOAD_ERROR_COPY[error.code];
  }

  if (error instanceof ConvexError) {
    const copy = copyFromStructuredData(error.data);
    if (copy) return copy;
  }

  if (error && typeof error === "object" && "data" in error) {
    const copy = copyFromStructuredData((error as { data: unknown }).data);
    if (copy) return copy;
  }

  if (error instanceof Error) {
    if (error.name === "AbortError") {
      return CONNECTION_ISSUE_ERROR;
    }
    const copy = copyFromRawMessage(error.message);
    if (copy) return copy;
    return DEFAULT_UPLOAD_ERROR;
  }

  if (typeof error === "string") {
    const copy = copyFromRawMessage(error);
    if (copy) return copy;
  }

  return DEFAULT_UPLOAD_ERROR;
}
