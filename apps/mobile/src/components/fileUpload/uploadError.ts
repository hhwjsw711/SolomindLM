import { DEFAULT_MOBILE_LOCALE, type MobileLocale } from "@mobile/i18n/locales";
import { translateMobile } from "@mobile/i18n/messages";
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

function getFileUploadErrorCopy(code: FileUploadErrorCode, locale: MobileLocale): UploadErrorCopy {
  switch (code) {
    case "CAMERA_PERMISSION_DENIED":
      return {
        title: translateMobile(locale, "upload.error.cameraPermissionTitle"),
        message: translateMobile(locale, "upload.error.cameraPermissionMessage"),
      };
    case "PHOTO_LIBRARY_PERMISSION_DENIED":
      return {
        title: translateMobile(locale, "upload.error.photoPermissionTitle"),
        message: translateMobile(locale, "upload.error.photoPermissionMessage"),
      };
    case "FILE_READ_FAILED":
      return {
        title: translateMobile(locale, "upload.error.fileReadTitle"),
        message: translateMobile(locale, "upload.error.fileReadMessage"),
      };
    case "STORAGE_UPLOAD_FAILED":
      return {
        title: translateMobile(locale, "upload.error.storageUploadTitle"),
        message: translateMobile(locale, "upload.error.storageUploadMessage"),
      };
    case "STORAGE_INVALID_RESPONSE":
      return {
        title: translateMobile(locale, "upload.error.storageInvalidTitle"),
        message: translateMobile(locale, "upload.error.storageInvalidMessage"),
      };
  }
}

function getDefaultUploadError(locale: MobileLocale): UploadErrorCopy {
  return {
    title: translateMobile(locale, "upload.error.defaultTitle"),
    message: translateMobile(locale, "upload.error.defaultMessage"),
  };
}

function getSignInRequiredError(locale: MobileLocale): UploadErrorCopy {
  return {
    title: translateMobile(locale, "upload.signInRequiredTitle"),
    message: translateMobile(locale, "upload.error.sessionExpiredMessage"),
  };
}

function getConnectionIssueError(locale: MobileLocale): UploadErrorCopy {
  return {
    title: translateMobile(locale, "upload.error.connectionTitle"),
    message: translateMobile(locale, "upload.error.connectionMessage"),
  };
}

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
    super(getFileUploadErrorCopy(code, DEFAULT_MOBILE_LOCALE).message);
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

function copyFromStructuredData(data: unknown, locale: MobileLocale): UploadErrorCopy | null {
  if (typeof data === "string") {
    const trimmed = data.trim();
    if (!trimmed) return null;
    if (/\b(unauthenticated|not authenticated|unauthorized)\b/i.test(trimmed)) {
      return getSignInRequiredError(locale);
    }
    return { title: translateMobile(locale, "upload.error.defaultTitle"), message: trimmed };
  }

  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;
  const code = typeof record.code === "string" ? record.code : undefined;
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (code && LIMIT_ERROR_CODES.has(code)) {
    if (code === "SOURCE_LIMIT_REACHED" || record.limitType === "sources") {
      return {
        title: translateMobile(locale, "upload.error.sourceLimitTitle"),
        message:
          locale === "en" && message
            ? message
            : translateMobile(locale, "upload.error.sourceLimitMessage"),
      };
    }
    if (code === "FEATURE_REQUIRES_PRO" || record.limitType === "plan") {
      return {
        title: translateMobile(locale, "upload.error.proRequiredTitle"),
        message:
          locale === "en" && message
            ? message
            : translateMobile(locale, "upload.error.proRequiredMessage"),
      };
    }
    return {
      title: translateMobile(locale, "upload.error.limitTitle"),
      message:
        locale === "en" && message ? message : translateMobile(locale, "upload.error.limitMessage"),
    };
  }

  if (code && ENDPOINT_ERROR_CODES.has(code)) {
    switch (code) {
      case "UNAUTHENTICATED":
        return getSignInRequiredError(locale);
      case "FORBIDDEN":
        return {
          title: translateMobile(locale, "upload.error.forbiddenTitle"),
          message:
            locale === "en" && message
              ? message
              : translateMobile(locale, "upload.error.forbiddenMessage"),
        };
      case "NOT_FOUND":
        return {
          title: translateMobile(locale, "upload.error.notFoundTitle"),
          message:
            locale === "en" && message
              ? message
              : translateMobile(locale, "upload.error.notFoundMessage"),
        };
      default:
        return {
          title: translateMobile(locale, "upload.error.defaultTitle"),
          message:
            locale === "en" && message
              ? message
              : translateMobile(locale, "upload.error.defaultMessage"),
        };
    }
  }

  const type = typeof record.type === "string" ? record.type : undefined;
  const detail = typeof record.detail === "string" ? record.detail.trim() : "";

  if (type === "STORAGE_ERROR") {
    return {
      title: translateMobile(locale, "upload.error.storageUploadTitle"),
      message:
        locale === "en" && detail
          ? detail
          : translateMobile(locale, "upload.error.storageUploadMessage"),
    };
  }
  if (type === "EXTERNAL_SERVICE_ERROR") {
    return {
      title: translateMobile(locale, "upload.error.serviceUnavailableTitle"),
      message:
        locale === "en" && detail
          ? detail
          : translateMobile(locale, "upload.error.serviceUnavailableMessage"),
    };
  }
  if (type === "INPUT_VALIDATION_ERROR") {
    return {
      title: translateMobile(locale, "upload.error.invalidFileTitle"),
      message:
        locale === "en" && detail
          ? detail
          : translateMobile(locale, "upload.error.invalidFileMessage"),
    };
  }

  return null;
}

function copyFromRawMessage(rawMessage: string, locale: MobileLocale): UploadErrorCopy | null {
  const embedded = tryExtractConvexPayloadFromMessage(rawMessage);
  if (embedded !== null) {
    const structured = copyFromStructuredData(embedded, locale);
    if (structured) return structured;
  }

  if (/camera permission/i.test(rawMessage)) {
    return getFileUploadErrorCopy("CAMERA_PERMISSION_DENIED", locale);
  }
  if (/(?:photo|media) library permission/i.test(rawMessage)) {
    return getFileUploadErrorCopy("PHOTO_LIBRARY_PERMISSION_DENIED", locale);
  }
  if (/\b(unauthenticated|not authenticated|unauthorized)\b/i.test(rawMessage)) {
    return getSignInRequiredError(locale);
  }
  if (
    /network request failed|failed to fetch|load failed|network error|timed? ?out|econnrefused|offline/i.test(
      rawMessage
    )
  ) {
    return getConnectionIssueError(locale);
  }

  return null;
}

export function getUploadErrorCopy(
  error: unknown,
  locale: MobileLocale = DEFAULT_MOBILE_LOCALE
): UploadErrorCopy {
  if (error instanceof FileUploadError) {
    return getFileUploadErrorCopy(error.code, locale);
  }

  if (error instanceof ConvexError) {
    const copy = copyFromStructuredData(error.data, locale);
    if (copy) return copy;
  }

  if (error && typeof error === "object" && "data" in error) {
    const copy = copyFromStructuredData((error as { data: unknown }).data, locale);
    if (copy) return copy;
  }

  if (error instanceof Error) {
    if (error.name === "AbortError") {
      return getConnectionIssueError(locale);
    }
    const copy = copyFromRawMessage(error.message, locale);
    if (copy) return copy;
    return getDefaultUploadError(locale);
  }

  if (typeof error === "string") {
    const copy = copyFromRawMessage(error, locale);
    if (copy) return copy;
  }

  return getDefaultUploadError(locale);
}
