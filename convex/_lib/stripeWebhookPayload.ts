/**
 * Pure parsers for Stripe webhook payloads across API versions.
 *
 * Starting in Stripe API `2025-03-31.basil` (including `2026-02-25.clover` and
 * `2026-05-27.dahlia`):
 * - `current_period_start` / `current_period_end` live on each subscription item
 *   (`subscription.items.data[0]`) instead of the top-level subscription object.
 * - `invoice.subscription` moved to `invoice.parent.subscription_details.subscription`.
 */

type SubscriptionPeriodItem = {
  current_period_start?: number | null;
  current_period_end?: number | null;
};

type SubscriptionPeriodSource = {
  current_period_start?: number | null;
  current_period_end?: number | null;
  items?: {
    data?: SubscriptionPeriodItem[];
  };
};

function toFiniteNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

/**
 * Extract subscription billing period timestamps in milliseconds.
 * Prefers `items.data[0].current_period_*` (Basil/Clover/Dahlia+) and falls back
 * to top-level `current_period_*` (pre-Basil). If `end` is missing while `start`
 * is present, synthesizes an approximate period end from `interval`.
 */
export function extractSubscriptionPeriodMs(
  subscription: SubscriptionPeriodSource,
  interval: string
): { currentPeriodStart: number; currentPeriodEnd: number } {
  const item = subscription.items?.data?.[0];
  const periodStartSec =
    toFiniteNumber(item?.current_period_start) ??
    toFiniteNumber(subscription.current_period_start) ??
    0;
  let periodEndSec =
    toFiniteNumber(item?.current_period_end) ??
    toFiniteNumber(subscription.current_period_end) ??
    0;

  if (!periodEndSec && periodStartSec) {
    const isYearly = interval === "year";
    periodEndSec = periodStartSec + (isYearly ? 365 * 24 * 60 * 60 : 31 * 24 * 60 * 60);
  }

  return {
    currentPeriodStart: periodStartSec * 1000,
    currentPeriodEnd: periodEndSec * 1000,
  };
}

type InvoiceSubscriptionRef = string | { id?: string } | null | undefined;

type InvoiceSubscriptionSource = {
  subscription?: InvoiceSubscriptionRef;
  parent?: {
    subscription_details?: {
      subscription?: InvoiceSubscriptionRef;
    } | null;
  } | null;
};

/**
 * Extract the Stripe subscription ID from an Invoice object across legacy
 * (`invoice.subscription`) and Basil/Clover/Dahlia+ (`invoice.parent.subscription_details.subscription`)
 * API versions.
 */
export function extractInvoiceSubscriptionId(
  invoice: InvoiceSubscriptionSource
): string | undefined {
  const ref = invoice.subscription ?? invoice.parent?.subscription_details?.subscription;
  if (typeof ref === "string" && ref.length > 0) return ref;
  if (ref && typeof ref === "object" && typeof ref.id === "string" && ref.id.length > 0) {
    return ref.id;
  }
  return undefined;
}
