import { FREE_FEATURE_LIMITS, type LimitWindow, PRO_FEATURE_LIMITS } from "@convex/_lib/errors";
import { Check } from "lucide-react";
import React from "react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { useToast } from "@/shared/contexts/useToast";
import { type TranslateFn, useI18n } from "@/shared/i18n/useI18n";
import { useConfirmDialog } from "@/shared/ui/useConfirmDialog";
import { getUserFacingErrorMessage } from "@/shared/utils/errorParser";
import { canOfferPurchases } from "@/utils/platformDetection";

function getSubscriptionStatusLabel(t: TranslateFn, status: string | undefined): string {
  switch (status) {
    case "active":
      return t("billing.status.active");
    case "trialing":
      return t("billing.status.trialing");
    case "past_due":
      return t("billing.status.past_due");
    case "canceled":
      return t("billing.status.canceled");
    case "unpaid":
      return t("billing.status.unpaid");
    case "incomplete":
      return t("billing.status.incomplete");
    case "incomplete_expired":
      return t("billing.status.incomplete_expired");
    case "paused":
      return t("billing.status.paused");
    default:
      return status ?? "";
  }
}

function getWindowLabel(t: TranslateFn, window: LimitWindow): string {
  switch (window) {
    case "day":
      return t("billing.window.day");
    case "week":
      return t("billing.window.week");
    case "month":
      return t("billing.window.month");
  }
}

function getLocalizedFreeFeatures(t: TranslateFn): string[] {
  const chat = FREE_FEATURE_LIMITS.chat!;
  const flashcard = FREE_FEATURE_LIMITS.flashcard!;
  const audio = FREE_FEATURE_LIMITS.audio!;
  const litReview = FREE_FEATURE_LIMITS.literatureReview!;
  return [
    t("billing.feature.freeNotebooks"),
    t("billing.feature.chatMessages", { count: chat.rate, window: getWindowLabel(t, chat.window) }),
    t("billing.feature.freeStudioTools", {
      count: flashcard.rate,
      window: getWindowLabel(t, flashcard.window),
    }),
    t("billing.feature.audioRecaps", {
      count: audio.rate,
      window: getWindowLabel(t, audio.window),
    }),
    t("billing.feature.freeLitReview", {
      count: litReview.rate,
      window: getWindowLabel(t, litReview.window),
    }),
  ];
}

function getLocalizedProFeatures(t: TranslateFn): string[] {
  const chat = PRO_FEATURE_LIMITS.chat;
  const flashcard = PRO_FEATURE_LIMITS.flashcard;
  const audio = PRO_FEATURE_LIMITS.audio;
  const litReview = PRO_FEATURE_LIMITS.literatureReview;
  const deepResearch = PRO_FEATURE_LIMITS.deepResearch;
  const infographic = PRO_FEATURE_LIMITS.infographic;
  return [
    t("billing.feature.proNotebooks"),
    t("billing.feature.chatMessages", { count: chat.rate, window: getWindowLabel(t, chat.window) }),
    t("billing.feature.proStudioTools", {
      count: flashcard.rate,
      window: getWindowLabel(t, flashcard.window),
    }),
    t("billing.feature.audioRecaps", {
      count: audio.rate,
      window: getWindowLabel(t, audio.window),
    }),
    t("billing.feature.proLitReviews", {
      count: litReview.rate,
      window: getWindowLabel(t, litReview.window),
    }),
    t("billing.feature.deepResearch", {
      count: deepResearch.rate,
      window: getWindowLabel(t, deepResearch.window),
    }),
    t("billing.feature.infographics", {
      count: infographic.rate,
      window: getWindowLabel(t, infographic.window),
    }),
  ];
}

import {
  formatUsd,
  PRO_PRICE_USD,
  PRO_YEARLY_PER_MONTH_USD,
  PRO_YEARLY_SAVINGS_PERCENT,
} from "../planPricing";
import {
  useCancelSubscription,
  useCreateCheckout,
  useCreatePortalSession,
  useSubscriptionStatus,
} from "../services/subscriptionApi";
import { PlanCard } from "./PlanCard";

interface BillingPageProps {
  onBack: () => void;
}

export const BillingPage: React.FC<BillingPageProps> = ({ onBack }) => {
  const { locale, t } = useI18n();
  const status = useSubscriptionStatus();
  const { confirm, ConfirmDialogComponent } = useConfirmDialog();
  const freeFeatures = getLocalizedFreeFeatures(t);
  const proFeatures = getLocalizedProFeatures(t);
  const { error: toastError } = useToast();
  const createCheckout = useCreateCheckout();
  const createPortalSession = useCreatePortalSession();
  const cancelSubscription = useCancelSubscription();
  const purchasable = canOfferPurchases();

  const handleUpgrade = async (interval: "month" | "year") => {
    try {
      // Use root URL with query params - App.tsx handles the redirect
      const successUrl = `${window.location.origin}?success=true`;
      const cancelUrl = `${window.location.origin}?canceled=true`;

      const session = await createCheckout(interval, successUrl, cancelUrl);
      window.location.href = session.url;
    } catch (error) {
      console.error("Failed to create checkout:", error);
      toastError(getUserFacingErrorMessage(error, t("billing.error.checkout")));
    }
  };

  // Existing subscribers switch billing interval through the Stripe customer
  // portal rather than a fresh Checkout Session, which would create a second,
  // concurrent subscription instead of changing the current one.
  const handleManagePlan = async () => {
    try {
      const { url } = await createPortalSession(window.location.origin);
      window.location.href = url;
    } catch (error) {
      console.error("Failed to open billing portal:", error);
      toastError(getUserFacingErrorMessage(error, t("billing.error.portal")));
    }
  };

  const handleCancel = async () => {
    const confirmed = await confirm(
      t("billing.cancelSubscription"),
      t("billing.cancelConfirmBody"),
      {
        confirmText: t("billing.cancelSubscription"),
        cancelText: t("billing.keepSubscription"),
        variant: "danger",
      }
    );
    if (!confirmed) return;

    try {
      await cancelSubscription();
    } catch (error) {
      console.error("Failed to cancel subscription:", error);
      toastError(getUserFacingErrorMessage(error, t("billing.error.cancel")));
    }
  };

  return (
    <>
      <div className="min-h-screen bg-background flex flex-col">
        {/* Hero Section */}
        <div className="pt-16 pb-12 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <button
              onClick={onBack}
              className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>←</span> {t("billing.back")}
            </button>
            <h1 className="text-5xl font-serif font-bold mb-4 text-foreground">
              {purchasable ? t("billing.choosePlan") : t("billing.yourPlan")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {status?.hasSubscription
                ? t("billing.subtitle.subscribed")
                : purchasable
                  ? t("billing.subtitle.purchasable")
                  : t("billing.subtitle.summary")}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 px-4">
          <div className="max-w-6xl mx-auto">
            {/* Current Plan Section */}
            {status?.hasSubscription && (
              <Card className="mb-12">
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-display font-bold mb-1 text-foreground">
                        {t("billing.proPlan")}
                      </h2>
                      <p className="text-muted-foreground mb-1">
                        {status.interval === "month"
                          ? t("billing.monthlyBilling")
                          : t("billing.yearlyBilling")}
                      </p>
                      {status.currentPeriodEnd && (
                        <p className="text-sm text-muted-foreground">
                          {t(
                            status.cancelAtPeriodEnd ? "billing.accessUntil" : "billing.renewsOn",
                            {
                              date: new Date(status.currentPeriodEnd).toLocaleDateString(locale, {
                                dateStyle: "long",
                              }),
                            }
                          )}
                        </p>
                      )}
                      {status.cancelAtPeriodEnd && (
                        <p className="text-sm text-warning-muted-foreground font-medium mt-2">
                          ⚠️ {t("billing.cancelsAtPeriodEnd")}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      {purchasable && (
                        <>
                          <div className="text-sm text-muted-foreground mb-2">
                            {t("billing.currentPrice")}
                          </div>
                          <p className="text-3xl font-display font-bold mb-3">
                            ${status.amount ? (status.amount / 100).toFixed(0) : 0}
                            <span className="text-lg font-normal text-muted-foreground">
                              {status.interval === "month"
                                ? t("billing.perMonth")
                                : t("billing.perYear")}
                            </span>
                          </p>
                        </>
                      )}
                      <div className="text-sm">
                        <p className="inline-block rounded-md bg-success/10 px-2 py-0.5 font-medium capitalize text-success">
                          ✓ {getSubscriptionStatusLabel(t, status.status)}
                        </p>
                      </div>
                    </div>
                  </div>
                  {!status.cancelAtPeriodEnd && (
                    <Button variant="outline" onClick={handleCancel} className="mt-6">
                      {t("billing.cancelSubscription")}
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Native app: plan summary only — no prices or checkout (see canOfferPurchases) */}
            {!purchasable && !status?.hasSubscription && (
              <Card className="mx-auto mb-12 max-w-md">
                <CardContent>
                  <h2 className="text-2xl font-display font-bold mb-1 text-foreground">
                    {t("billing.freePlan")}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    {t("billing.yourCurrentPlan")}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {freeFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          aria-hidden
                          className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                        />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Pricing Cards Grid */}
            {purchasable && (
              <div className="mb-12 grid gap-8 lg:grid-cols-3">
                <PlanCard
                  title={t("billing.plan.free")}
                  subtitle={
                    status?.hasSubscription
                      ? t("billing.plan.freeSubtitleSubscribed")
                      : t("billing.plan.freeSubtitleDefault")
                  }
                  price={formatUsd(0)}
                  featuresLabel={t("billing.plan.included")}
                  features={freeFeatures}
                  action={
                    status?.hasSubscription ? (
                      <Button variant="outline" size="lg" onClick={onBack} className="w-full">
                        {t("billing.plan.downgrade")}
                      </Button>
                    ) : (
                      <Button variant="secondary" size="lg" disabled className="w-full">
                        {t("billing.plan.currentPlan")}
                      </Button>
                    )
                  }
                />
                <PlanCard
                  title={t("billing.plan.yearly")}
                  subtitle={t("billing.plan.yearlySubtitle")}
                  price={formatUsd(PRO_YEARLY_PER_MONTH_USD)}
                  priceNote={t("billing.plan.yearlyPriceNote", {
                    price: formatUsd(PRO_PRICE_USD.yearly),
                  })}
                  badge={t("billing.plan.savePercent", { percent: PRO_YEARLY_SAVINGS_PERCENT })}
                  highlighted
                  featuresLabel={t("billing.plan.everythingIncluded")}
                  features={proFeatures}
                  action={
                    status?.hasSubscription && status.interval === "year" ? (
                      <Button variant="secondary" size="lg" disabled className="w-full">
                        {t("billing.plan.currentPlan")}
                      </Button>
                    ) : (
                      <Button
                        size="lg"
                        onClick={() =>
                          status?.hasSubscription ? handleManagePlan() : handleUpgrade("year")
                        }
                        className="w-full"
                      >
                        {status?.hasSubscription
                          ? t("billing.plan.switchToYearly")
                          : t("billing.plan.getStarted")}
                      </Button>
                    )
                  }
                />
                <PlanCard
                  title={t("billing.plan.monthly")}
                  subtitle={t("billing.plan.monthlySubtitle")}
                  price={formatUsd(PRO_PRICE_USD.monthly)}
                  proChecks
                  featuresLabel={t("billing.plan.everythingIncluded")}
                  features={proFeatures}
                  action={
                    status?.hasSubscription && status.interval === "month" ? (
                      <Button variant="secondary" size="lg" disabled className="w-full">
                        {t("billing.plan.currentPlan")}
                      </Button>
                    ) : (
                      <Button
                        size="lg"
                        onClick={() =>
                          status?.hasSubscription ? handleManagePlan() : handleUpgrade("month")
                        }
                        className="w-full"
                      >
                        {status?.hasSubscription
                          ? t("billing.plan.switchToMonthly")
                          : t("billing.plan.getStarted")}
                      </Button>
                    )
                  }
                />
              </div>
            )}
          </div>
        </div>
      </div>
      <ConfirmDialogComponent />
    </>
  );
};
