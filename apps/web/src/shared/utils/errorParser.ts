/**
 * Error parser utilities for handling limit errors from Convex backend.
 * Parses both new structured errors and legacy string-based errors.
 */

import {
  type DailyFeature,
  type LimitType,
  type LimitWindow,
  PRO_FEATURE_LIMITS,
} from "@convex/_lib/errors";
import { ConvexError } from "convex/values";
import { getActiveLocale, type UiLocale } from "@/shared/i18n/locales";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { translate } from "@/shared/i18n/translate";

const LIMIT_TYPES: readonly LimitType[] = [
  "notebook",
  "source",
  "daily",
  "plan",
  "concurrent",
  "retry",
];

function isLimitType(value: unknown): value is LimitType {
  return LIMIT_TYPES.includes(value as LimitType);
}

function inferIsProFromDailyCap(feature: DailyFeature | undefined, limit: number): boolean {
  if (!feature) return false;
  return PRO_FEATURE_LIMITS[feature]?.rate === limit;
}

function parseLimitFromObject(o: Record<string, unknown>): ParsedLimitError | null {
  const limitType = o.limitType;
  if (
    typeof o.code !== "string" ||
    typeof o.limit !== "number" ||
    typeof o.current !== "number" ||
    !isLimitType(limitType)
  ) {
    return null;
  }
  return {
    isLimitError: true,
    code: o.code,
    limit: o.limit,
    current: o.current,
    limitType,
    feature: o.feature as DailyFeature | undefined,
    window: o.window as LimitWindow | undefined,
    message: typeof o.message === "string" ? o.message : undefined,
    isPro: Boolean(o.isPro),
  };
}

function parseLimitFromConvexErrorData(error: unknown): ParsedLimitError | null {
  if (!(error instanceof ConvexError)) return null;
  const d = error.data;
  if (!d || typeof d !== "object") return null;
  return parseLimitFromObject(d as Record<string, unknown>);
}

/**
 * Parsed limit error data
 */
export interface ParsedLimitError {
  isLimitError: true;
  code: string;
  limit: number;
  current: number;
  limitType: LimitType;
  feature?: DailyFeature;
  /** Usage window for "daily" limits; absent on errors from older servers (treated as a day). */
  window?: LimitWindow;
  /** The server's readable message, when it sent one. */
  message?: string;
  isPro: boolean;
}

/** Limits that upgrading to Pro raises or removes. */
export function isUpgradeableLimit(parsed: ParsedLimitError): boolean {
  return parsed.limitType !== "concurrent" && parsed.limitType !== "retry";
}

/**
 * Type guard to check if an error is a LimitError from backend
 */
export function isLimitError(error: unknown): error is ParsedLimitError {
  if (!error || typeof error !== "object") return false;

  // Check for structured error with data property (from Convex serialization)
  const err = error as any;
  if (err.data && typeof err.data === "object") {
    return (
      typeof err.data.code === "string" &&
      typeof err.data.limit === "number" &&
      typeof err.data.current === "number" &&
      typeof err.data.limitType === "string"
    );
  }

  // Check for direct LimitError properties
  return (
    typeof err.code === "string" &&
    typeof err.limit === "number" &&
    typeof err.current === "number" &&
    typeof err.limitType === "string"
  );
}

/**
 * Parse an error and extract limit-related information.
 * Handles both new structured errors and legacy string-based errors.
 */
export function parseLimitError(error: unknown): ParsedLimitError | null {
  if (!error) return null;

  const fromConvexData = parseLimitFromConvexErrorData(error);
  if (fromConvexData) return fromConvexData;

  // Handle Error objects
  if (error instanceof Error) {
    // Try to parse the error message for legacy errors
    const legacyParse = parseLegacyLimitError(error.message);
    if (legacyParse) {
      return legacyParse;
    }

    // Check if error has structured data attached
    const err = error as any;
    if (err.data && isLimitError(err.data)) {
      const raw = err.data as Record<string, unknown>;
      return {
        isLimitError: true,
        code: String(raw.code),
        limit: Number(raw.limit),
        current: Number(raw.current),
        limitType: raw.limitType as ParsedLimitError["limitType"],
        feature: raw.feature as DailyFeature | undefined,
        isPro: Boolean(raw.isPro),
      };
    }
  }

  // Check if it's already a structured error
  if (isLimitError(error)) {
    return {
      isLimitError: true,
      code: error.code,
      limit: error.limit,
      current: error.current,
      limitType: error.limitType,
      feature: error.feature,
      isPro: error.isPro,
    };
  }

  // Handle plain objects with error data
  if (typeof error === "object" && error !== null) {
    const err = error as any;
    if (err.data && isLimitError(err.data)) {
      const raw = err.data as Record<string, unknown>;
      return {
        isLimitError: true,
        code: String(raw.code),
        limit: Number(raw.limit),
        current: Number(raw.current),
        limitType: raw.limitType as ParsedLimitError["limitType"],
        feature: raw.feature as DailyFeature | undefined,
        isPro: Boolean(raw.isPro),
      };
    }
  }

  return null;
}

/**
 * Parse legacy string-based error messages.
 * This handles errors that don't have structured data but contain
 * recognizable patterns.
 */
function parseLegacyLimitError(message: string): ParsedLimitError | null {
  const lowerMessage = message.toLowerCase();

  // Notebook limit errors
  if (lowerMessage.includes("notebook limit")) {
    const match = message.match(/(\d+)\/(\d+)/);
    if (match) {
      const current = parseInt(match[1], 10);
      const limit = parseInt(match[2], 10);
      return {
        isLimitError: true,
        code: "NOTEBOOK_LIMIT_REACHED",
        limit,
        current,
        limitType: "notebook",
        isPro: limit > 5,
      };
    }
    // Try to extract just the limit number
    const limitMatch = message.match(/limit reached \((\d+)\)/);
    if (limitMatch) {
      const limit = parseInt(limitMatch[1], 10);
      return {
        isLimitError: true,
        code: "NOTEBOOK_LIMIT_REACHED",
        limit,
        current: limit,
        limitType: "notebook",
        isPro: limit > 5,
      };
    }
  }

  // Source limit errors
  if (lowerMessage.includes("source limit")) {
    const match = message.match(/(\d+)\/(\d+)/);
    if (match) {
      const current = parseInt(match[1], 10);
      const limit = parseInt(match[2], 10);
      return {
        isLimitError: true,
        code: "SOURCE_LIMIT_REACHED",
        limit,
        current,
        limitType: "source",
        isPro: limit > 20,
      };
    }
    const limitMatch = message.match(/limit reached \((\d+)\)/);
    if (limitMatch) {
      const limit = parseInt(limitMatch[1], 10);
      return {
        isLimitError: true,
        code: "SOURCE_LIMIT_REACHED",
        limit,
        current: limit,
        limitType: "source",
        isPro: limit > 20,
      };
    }
  }

  // Daily limit errors
  if (lowerMessage.includes("daily") && lowerMessage.includes("limit")) {
    // Try to detect feature type
    let feature: DailyFeature | undefined;
    if (lowerMessage.includes("chat")) feature = "chat";
    else if (lowerMessage.includes("flashcard")) feature = "flashcard";
    else if (lowerMessage.includes("quiz")) feature = "quiz";
    else if (lowerMessage.includes("report")) feature = "report";
    else if (lowerMessage.includes("audio")) feature = "audio";
    else if (lowerMessage.includes("written question")) feature = "writtenQuestion";
    else if (lowerMessage.includes("spreadsheet")) feature = "spreadsheet";
    else if (lowerMessage.includes("infographic")) feature = "infographic";
    else if (lowerMessage.includes("mind map")) feature = "mindmap";
    else if (lowerMessage.includes("literature review")) feature = "literatureReview";
    else if (lowerMessage.includes("deep research")) feature = "deepResearch";

    const match = message.match(/(\d+)\/(\d+)/);
    if (match) {
      const current = parseInt(match[1], 10);
      const limit = parseInt(match[2], 10);
      return {
        isLimitError: true,
        code: "DAILY_LIMIT_REACHED",
        limit,
        current,
        limitType: "daily",
        feature,
        isPro: inferIsProFromDailyCap(feature, limit),
      };
    }
  }

  return null;
}

const FEATURE_NAMES: Record<DailyFeature, { one: string; many: string }> = {
  chat: { one: "chat message", many: "messages" },
  flashcard: { one: "flashcard set", many: "flashcard sets" },
  quiz: { one: "quiz", many: "quizzes" },
  report: { one: "report", many: "reports" },
  audio: { one: "audio overview", many: "audio overviews" },
  writtenQuestion: { one: "written question set", many: "question sets" },
  spreadsheet: { one: "spreadsheet", many: "spreadsheets" },
  infographic: { one: "infographic", many: "infographics" },
  sourceGuide: { one: "source guide", many: "source guides" },
  mindmap: { one: "mind map", many: "mind maps" },
  literatureReview: { one: "literature review", many: "literature reviews" },
  deepResearch: { one: "deep research", many: "deep research runs" },
};

function capitalize(text: string): string {
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
}

/**
 * Get a user-friendly error message for a limit error
 */
export function getLimitErrorMessage(
  parsedError: ParsedLimitError,
  locale: UiLocale = getActiveLocale()
): string {
  const { limitType, limit, current, feature } = parsedError;

  if (limitType === "notebook") {
    return translate(locale, "error.limit.notebook", { current, limit });
  }

  if (limitType === "source") {
    return translate(locale, "error.limit.source", { current, limit });
  }

  if (limitType === "plan") {
    if (!feature) return translate(locale, "error.limit.proFeatureGeneric");
    const oneKey = `error.feature.${feature}.one` as TranslationKey;
    const localizedFeature = FEATURE_NAMES[feature] ? translate(locale, oneKey) : feature;
    const displayFeature = locale === "en" ? capitalize(localizedFeature) : localizedFeature;
    return translate(locale, "error.limit.proFeature", { feature: displayFeature });
  }

  if (limitType === "concurrent" || limitType === "retry") {
    if (locale === "en" && parsedError.message) return parsedError.message;
    return translate(locale, "error.limit.generic", { current, limit });
  }

  if (limitType === "daily" && feature) {
    const oneKey = `error.feature.${feature}.one` as TranslationKey;
    const featureName = FEATURE_NAMES[feature] ? translate(locale, oneKey) : feature;
    const windowKey = parsedError.window ?? "day";
    const windowAdj = translate(locale, `error.window.${windowKey}.adjective` as TranslationKey);
    return translate(locale, "error.limit.daily", {
      window: windowAdj,
      feature: featureName,
      current,
      limit,
    });
  }

  return translate(locale, "error.limit.generic", { current, limit });
}

/**
 * Get the upgrade message for a limit error
 */
export function getUpgradeMessage(
  parsedError: ParsedLimitError,
  locale: UiLocale = getActiveLocale()
): string {
  const { limitType, feature, isPro } = parsedError;

  if (!isUpgradeableLimit(parsedError)) return "";

  if (isPro) {
    if (limitType === "daily") {
      const windowKey = parsedError.window ?? "day";
      const rolling = translate(locale, `error.window.${windowKey}.rolling` as TranslationKey);
      return translate(locale, "error.upgrade.proDaily", { rolling });
    }
    return translate(locale, "error.upgrade.proOther");
  }

  if (limitType === "plan") {
    return translate(locale, "error.upgrade.plan");
  }

  if (limitType === "notebook") {
    return translate(locale, "error.upgrade.notebook");
  }

  if (limitType === "source") {
    return translate(locale, "error.upgrade.source");
  }

  if (limitType === "daily" && feature && PRO_FEATURE_LIMITS[feature]) {
    const pro = PRO_FEATURE_LIMITS[feature];
    const many = translate(locale, `error.feature.${feature}.many` as TranslationKey);
    const per = translate(locale, `error.window.${pro.window}.per` as TranslationKey);
    return translate(locale, "error.upgrade.daily", { rate: pro.rate, feature: many, per });
  }

  return translate(locale, "error.upgrade.generic");
}

// --- Structured service errors (ConvexError.data.type from convex/_lib/errors.ts) ---

type ParsedExternalServiceError = {
  kind: "external_service";
  service: string;
  retryable: boolean;
  statusCode?: number;
  endpoint?: string;
  detail?: string;
};

type ParsedStorageError = {
  kind: "storage";
  operation: string;
  fileName?: string;
  storageId?: string;
  detail?: string;
};

type ParsedInputValidationError = {
  kind: "input_validation";
  field?: string;
  detail?: string;
};

type EndpointErrorCode =
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "BAD_REQUEST"
  | "CONFLICT"
  | "INTERNAL_ERROR";

const ENDPOINT_ERROR_CODES: readonly EndpointErrorCode[] = [
  "UNAUTHENTICATED",
  "FORBIDDEN",
  "NOT_FOUND",
  "BAD_REQUEST",
  "CONFLICT",
  "INTERNAL_ERROR",
];

type ParsedEndpointError = {
  kind: "endpoint";
  code: EndpointErrorCode;
  message: string;
  field?: string;
};

export type ParsedServiceError =
  | ParsedExternalServiceError
  | ParsedStorageError
  | ParsedInputValidationError
  | ParsedEndpointError;

function convexErrorDataObject(error: unknown): Record<string, unknown> | null {
  if (error instanceof ConvexError) {
    const d = error.data;
    if (d && typeof d === "object" && !Array.isArray(d)) {
      return d as Record<string, unknown>;
    }
    return null;
  }
  if (error && typeof error === "object" && "data" in error) {
    const d = (error as { data: unknown }).data;
    if (d && typeof d === "object" && !Array.isArray(d)) {
      return d as Record<string, unknown>;
    }
  }
  return null;
}

/**
 * Parse EXTERNAL_SERVICE_ERROR / STORAGE_ERROR / INPUT_VALIDATION_ERROR from ConvexError.data
 */
export function parseServiceError(error: unknown): ParsedServiceError | null {
  const o = convexErrorDataObject(error);
  if (!o) return null;

  const t = o.type;
  if (t === "EXTERNAL_SERVICE_ERROR") {
    if (typeof o.service !== "string" || typeof o.retryable !== "boolean") return null;
    return {
      kind: "external_service",
      service: o.service,
      retryable: o.retryable,
      statusCode: typeof o.statusCode === "number" ? o.statusCode : undefined,
      endpoint: typeof o.endpoint === "string" ? o.endpoint : undefined,
      detail: typeof o.detail === "string" ? o.detail : undefined,
    };
  }
  if (t === "STORAGE_ERROR") {
    if (typeof o.operation !== "string") return null;
    return {
      kind: "storage",
      operation: o.operation,
      fileName: typeof o.fileName === "string" ? o.fileName : undefined,
      storageId: typeof o.storageId === "string" ? o.storageId : undefined,
      detail: typeof o.detail === "string" ? o.detail : undefined,
    };
  }
  if (t === "INPUT_VALIDATION_ERROR") {
    return {
      kind: "input_validation",
      field: typeof o.field === "string" ? o.field : undefined,
      detail: typeof o.detail === "string" ? o.detail : undefined,
    };
  }
  if (
    typeof o.code === "string" &&
    ENDPOINT_ERROR_CODES.includes(o.code as EndpointErrorCode) &&
    typeof o.message === "string"
  ) {
    return {
      kind: "endpoint",
      code: o.code as EndpointErrorCode,
      message: o.message,
      field: typeof o.field === "string" ? o.field : undefined,
    };
  }
  return null;
}

const STORAGE_OPERATION_KEYS: Record<string, TranslationKey> = {
  getUrl: "error.storageOp.getUrl",
  read: "error.storageOp.read",
  put: "error.storageOp.put",
  upload: "error.storageOp.upload",
  write: "error.storageOp.write",
  download: "error.storageOp.download",
  delete: "error.storageOp.delete",
};

const ENDPOINT_MESSAGE_KEYS: Record<string, TranslationKey> = {
  "Please select at least one source. Content generation uses only your selected sources.":
    "error.endpoint.selectAtLeastOneSource",
  "Title is required": "error.endpoint.titleRequired",
  "Title is required to publish": "error.endpoint.titleRequired",
  "Title cannot be empty": "error.endpoint.titleEmpty",
  "Prompt text is required": "error.endpoint.promptTextRequired",
  "Prompt text is required to publish": "error.endpoint.promptTextRequired",
  "Prompt text cannot be empty": "error.endpoint.promptTextEmpty",
  "Enter a description first": "error.endpoint.descriptionRequired",
  "Description is too long": "error.endpoint.descriptionTooLong",
  "Detail is too long": "error.endpoint.detailTooLong",
  "Answer is too long to save": "error.endpoint.answerTooLong",
  "Already public": "error.endpoint.alreadyPublic",
  "Not public": "error.endpoint.notPublic",
  "Already reported": "error.endpoint.alreadyReported",
  "This feedback already has a GitHub issue": "error.endpoint.alreadyHasIssue",
  "A GitHub sync for this feedback is already in progress": "error.endpoint.syncInProgress",
  "Rating must be an integer from 1 to 5": "error.endpoint.ratingRange",
};

function localizeStorageOperation(operation: string, locale: UiLocale): string {
  const key = STORAGE_OPERATION_KEYS[operation];
  return key ? translate(locale, key) : operation;
}

export function getServiceErrorMessage(
  parsed: ParsedServiceError,
  locale: UiLocale = getActiveLocale()
): string {
  switch (parsed.kind) {
    case "external_service":
      if (locale === "en" && parsed.detail) return parsed.detail;
      return translate(
        locale,
        parsed.retryable ? "error.service.externalRetry" : "error.service.externalUnavailable",
        { service: parsed.service }
      );
    case "storage":
      if (locale === "en" && parsed.detail) return parsed.detail;
      return translate(locale, "error.service.storageFailed", {
        operation: localizeStorageOperation(parsed.operation, locale),
      });
    case "input_validation":
      if (locale === "en" && parsed.detail) return parsed.detail;
      return translate(locale, "error.service.invalidInput");
    case "endpoint":
      if (locale !== "en") {
        if (parsed.code === "UNAUTHENTICATED") {
          return translate(locale, "error.endpoint.unauthenticated");
        }
        if (parsed.code === "FORBIDDEN") return translate(locale, "error.endpoint.forbidden");
        if (parsed.code === "NOT_FOUND") return translate(locale, "error.endpoint.notFound");
        if (parsed.code === "INTERNAL_ERROR") return translate(locale, "error.endpoint.internal");
        if (parsed.code === "BAD_REQUEST" || parsed.code === "CONFLICT") {
          const mapped = ENDPOINT_MESSAGE_KEYS[parsed.message.trim()];
          if (mapped) return translate(locale, mapped);
          return translate(
            locale,
            parsed.code === "CONFLICT" ? "error.endpoint.conflict" : "error.endpoint.badRequest"
          );
        }
      }
      return parsed.message;
    default:
      return translate(locale, "error.generic");
  }
}

/**
 * Limit errors first, then structured service errors.
 */
export function parseAppError(error: unknown): ParsedLimitError | ParsedServiceError | null {
  const limit = parseLimitError(error);
  if (limit) return limit;
  return parseServiceError(error);
}

const CONVEX_PREFIX_PATTERNS = [
  /^\[CONVEX [^\]]+\]\s*/i,
  /^\[Request ID: [^\]]+\]\s*/i,
  /^Server Error\s*/i,
  /^Uncaught ConvexError:\s*/i,
  /^Uncaught Error:\s*/i,
];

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

function cleanErrorMessage(raw: string): string {
  let msg = raw.trim();
  const calledByClientIdx = msg.search(/\r?\nCalled by client/);
  if (calledByClientIdx !== -1) {
    msg = msg.slice(0, calledByClientIdx).trim();
  }
  const stackLineIdx = msg.search(/\r?\n\s+at\s+/);
  if (stackLineIdx !== -1) {
    msg = msg.slice(0, stackLineIdx).trim();
  }
  let changed = true;
  while (changed) {
    changed = false;
    for (const pattern of CONVEX_PREFIX_PATTERNS) {
      const next = msg.replace(pattern, "").trim();
      if (next !== msg) {
        msg = next;
        changed = true;
      }
    }
  }
  if (!msg || /^server error\.?$/i.test(msg)) {
    return "";
  }
  return msg;
}

function formatEndpointMessage(parsed: ParsedEndpointError): string {
  const trimmed = parsed.message.trim();
  if (
    parsed.code === "UNAUTHENTICATED" &&
    /^(unauthenticated|not authenticated|unauthorized)$/i.test(trimmed)
  ) {
    return "Please sign in to continue.";
  }
  return trimmed || "Something went wrong.";
}

/**
 * Returns true if the error indicates the caller is not signed in.
 */
export function isUnauthenticatedError(error: unknown): boolean {
  const parsed = parseServiceError(error);
  if (parsed?.kind === "endpoint" && parsed.code === "UNAUTHENTICATED") {
    return true;
  }
  if (error instanceof Error) {
    const embedded = tryExtractConvexPayloadFromMessage(error.message);
    if (embedded && typeof embedded === "object") {
      const parsedEmbedded = parseServiceError({ data: embedded });
      if (parsedEmbedded?.kind === "endpoint" && parsedEmbedded.code === "UNAUTHENTICATED") {
        return true;
      }
    }
    return /\b(unauthenticated|not authenticated|unauthorized)\b/i.test(error.message);
  }
  if (typeof error === "string") {
    return /\b(unauthenticated|not authenticated|unauthorized)\b/i.test(error);
  }
  return false;
}

/**
 * Extracts a specific, user-facing error message from any Convex or JS error,
 * stripping Convex transport wrappers and preserving structured server reasons.
 */
export function getUserFacingErrorMessage(
  error: unknown,
  fallback?: string,
  options?: { fallbackOnRawError?: boolean; locale?: UiLocale }
): string {
  const locale = options?.locale ?? getActiveLocale();
  const resolvedFallback = fallback ?? translate(locale, "error.generic");

  const limit = parseLimitError(error);
  if (limit) {
    return getLimitErrorMessage(limit, locale);
  }

  const service = parseServiceError(error);
  if (service) {
    if (service.kind === "endpoint" && locale === "en") {
      return formatEndpointMessage(service);
    }
    return getServiceErrorMessage(service, locale);
  }

  if (error instanceof ConvexError && typeof error.data === "string") {
    const cleaned = error.data.trim();
    return cleaned || resolvedFallback;
  }
  if (
    error &&
    typeof error === "object" &&
    "data" in error &&
    typeof (error as { data: unknown }).data === "string"
  ) {
    const cleaned = (error as { data: string }).data.trim();
    return cleaned || resolvedFallback;
  }

  if (error instanceof Error) {
    const embedded = tryExtractConvexPayloadFromMessage(error.message);
    if (embedded !== null) {
      if (typeof embedded === "string") {
        const cleaned = embedded.trim();
        return cleaned || resolvedFallback;
      }
      if (typeof embedded === "object") {
        const embeddedLimit = parseLimitFromObject(embedded as Record<string, unknown>);
        if (embeddedLimit) return getLimitErrorMessage(embeddedLimit, locale);
        const embeddedService = parseServiceError({ data: embedded });
        if (embeddedService) {
          if (embeddedService.kind === "endpoint" && locale === "en") {
            return formatEndpointMessage(embeddedService);
          }
          return getServiceErrorMessage(embeddedService, locale);
        }
      }
    }

    if (options?.fallbackOnRawError) {
      return resolvedFallback;
    }

    const cleaned = cleanErrorMessage(error.message);
    return cleaned || resolvedFallback;
  }

  if (typeof error === "string") {
    if (options?.fallbackOnRawError) {
      return resolvedFallback;
    }
    const cleaned = cleanErrorMessage(error);
    return cleaned || resolvedFallback;
  }

  return resolvedFallback;
}
