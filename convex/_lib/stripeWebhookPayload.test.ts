import { describe, expect, it } from "vitest";
import { extractInvoiceSubscriptionId, extractSubscriptionPeriodMs } from "./stripeWebhookPayload";

describe("extractSubscriptionPeriodMs", () => {
  it("reads period timestamps from items.data[0] on Basil/Clover/Dahlia payloads", () => {
    const result = extractSubscriptionPeriodMs(
      {
        items: {
          data: [
            {
              current_period_start: 1_750_000_000,
              current_period_end: 1_752_678_400,
            },
          ],
        },
      },
      "month"
    );

    expect(result).toEqual({
      currentPeriodStart: 1_750_000_000_000,
      currentPeriodEnd: 1_752_678_400_000,
    });
  });

  it("falls back to legacy top-level current_period_* fields", () => {
    const result = extractSubscriptionPeriodMs(
      {
        current_period_start: 1_700_000_000,
        current_period_end: 1_731_536_000,
      },
      "year"
    );

    expect(result).toEqual({
      currentPeriodStart: 1_700_000_000_000,
      currentPeriodEnd: 1_731_536_000_000,
    });
  });

  it("never produces NaN when period fields are absent", () => {
    const result = extractSubscriptionPeriodMs({}, "month");
    expect(result).toEqual({ currentPeriodStart: 0, currentPeriodEnd: 0 });
    expect(Number.isNaN(result.currentPeriodStart)).toBe(false);
    expect(Number.isNaN(result.currentPeriodEnd)).toBe(false);
  });

  it("estimates period end from start and interval when end is omitted", () => {
    const startSec = 1_750_000_000;
    const yearly = extractSubscriptionPeriodMs(
      { items: { data: [{ current_period_start: startSec }] } },
      "year"
    );
    expect(yearly.currentPeriodStart).toBe(startSec * 1000);
    expect(yearly.currentPeriodEnd).toBe((startSec + 365 * 24 * 60 * 60) * 1000);
  });
});

describe("extractInvoiceSubscriptionId", () => {
  it("reads parent.subscription_details.subscription on Basil/Clover/Dahlia invoices", () => {
    expect(
      extractInvoiceSubscriptionId({
        parent: {
          subscription_details: {
            subscription: "sub_live_123",
          },
        },
      })
    ).toBe("sub_live_123");
  });

  it("reads expanded parent.subscription_details.subscription object", () => {
    expect(
      extractInvoiceSubscriptionId({
        parent: {
          subscription_details: {
            subscription: { id: "sub_live_456" },
          },
        },
      })
    ).toBe("sub_live_456");
  });

  it("supports legacy top-level invoice.subscription string and object", () => {
    expect(extractInvoiceSubscriptionId({ subscription: "sub_legacy_1" })).toBe("sub_legacy_1");
    expect(extractInvoiceSubscriptionId({ subscription: { id: "sub_legacy_2" } })).toBe(
      "sub_legacy_2"
    );
  });

  it("returns undefined for non-subscription invoices", () => {
    expect(extractInvoiceSubscriptionId({})).toBeUndefined();
    expect(
      extractInvoiceSubscriptionId({ parent: { subscription_details: null } })
    ).toBeUndefined();
  });
});
