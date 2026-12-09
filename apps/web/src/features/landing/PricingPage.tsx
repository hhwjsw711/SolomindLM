import { formatUsd, PRO_PRICE_USD, PRO_YEARLY_PER_MONTH_USD } from "@/features/billing/planPricing";
import { useI18n } from "@/shared/i18n/useI18n";
import { SEOMeta } from "@/shared/seo/SEOMeta";
import { ContentFaq } from "./components/content/ContentFaq";
import { MarketingPage } from "./components/content/MarketingPage";
import { PageHero } from "./components/content/PageHero";
import { PricingSection } from "./components/home/PricingSection";
import { getLocalizedBillingFaqs } from "./faqRegistry";
import { localizeBreadcrumbs } from "./i18n/localizeLandingPages";
import { PRICING_PAGE } from "./pricingPageContent";

/** /pricing: the home page's plan cards and the billing FAQ. */
export function PricingPage() {
  const { locale, t } = useI18n();
  const faqs = getLocalizedBillingFaqs(locale);
  const closing =
    locale === "en"
      ? PRICING_PAGE.closing
      : {
          body: t("landing.pricingPage.closingBody"),
          ctaLabel: t("landing.pricingPage.closingCta"),
        };

  return (
    <>
      <SEOMeta
        pagePath={PRICING_PAGE.path}
        title={locale === "en" ? PRICING_PAGE.title : t("landing.pricingPage.seoTitle")}
        description={
          locale === "en"
            ? PRICING_PAGE.description
            : t("landing.pricingPage.seoDescription", {
                yearly: formatUsd(PRO_YEARLY_PER_MONTH_USD),
                monthly: formatUsd(PRO_PRICE_USD.monthly),
              })
        }
        keywords={locale === "en" ? PRICING_PAGE.keywords : t("landing.pricingPage.seoKeywords")}
      />
      <MarketingPage closing={closing}>
        {(openSignup) => (
          <>
            <PageHero
              breadcrumbs={localizeBreadcrumbs(PRICING_PAGE.breadcrumbs, locale)}
              title={locale === "en" ? PRICING_PAGE.h1 : t("landing.pricingPage.h1")}
              titleAccent={
                locale === "en" ? PRICING_PAGE.h1Accent : t("landing.pricingPage.h1Accent")
              }
              lede={locale === "en" ? PRICING_PAGE.lede : t("landing.pricingPage.lede")}
            />
            <PricingSection
              onGetStarted={openSignup}
              note={
                locale === "en" ? PRICING_PAGE.currencyNote : t("landing.pricingPage.currencyNote")
              }
            />
            {faqs.length > 0 ? <ContentFaq id="pricing-faq-title" faqs={faqs} /> : null}
          </>
        )}
      </MarketingPage>
    </>
  );
}
