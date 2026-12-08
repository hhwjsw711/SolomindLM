import { ArrowRight } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { Card } from "@/shared/components/ui/card";
import { useI18n } from "@/shared/i18n/useI18n";
import { SEOMeta } from "@/shared/seo/SEOMeta";
import { CheckRow } from "./components/content/CheckRow";
import { ContentFaq } from "./components/content/ContentFaq";
import { LinkCard } from "./components/content/LinkCard";
import { MarketingPage } from "./components/content/MarketingPage";
import { PageHero } from "./components/content/PageHero";
import { SourceToOutput } from "./components/content/SourceToOutput";
import { Reveal } from "./components/home/Reveal";
import { Accent, SectionHeading } from "./components/home/SectionHeading";
import { localizeBreadcrumbs, localizeIntentLandingPage } from "./i18n/localizeLandingPages";
import {
  getIntentBreadcrumbItems,
  getIntentLandingLastUpdated,
  getIntentLandingPageByPath,
  getRelatedIntentPages,
  type IntentLandingCluster,
  type IntentLandingPageConfig,
} from "./intentLandingPages";
import { getIntentTool } from "./intentTools";

type IntentLandingPageProps = {
  pagePath: string;
};

/** A tool page: hero, source → output stage, proof points, FAQ, related tools, closing. */
export function IntentLandingPage({ pagePath }: IntentLandingPageProps) {
  const { t, locale } = useI18n();
  const basePage = getIntentLandingPageByPath(pagePath);
  if (!basePage) return <Navigate to="/" replace />;
  const page = localizeIntentLandingPage(basePage, locale);
  const related = getRelatedIntentPages(basePage).map((relatedPage) =>
    localizeIntentLandingPage(relatedPage, locale)
  );

  return (
    <>
      <SEOMeta
        pagePath={page.path}
        title={page.title}
        description={page.description}
        keywords={page.keywords}
      />
      <MarketingPage closing={{ body: page.conversionPromise, ctaLabel: page.ctaLabel }}>
        {(openSignup) => (
          <>
            <PageHero
              breadcrumbs={localizeBreadcrumbs(getIntentBreadcrumbItems(page), locale)}
              title={page.h1}
              titleAccent={page.h1Accent}
              lede={page.subheadline}
              updated={getIntentLandingLastUpdated(page)}
              cta={{ label: page.ctaLabel, onClick: openSignup }}
            />
            <section aria-label={t("landing.content.howItWorks")} className="px-6">
              <div className="mx-auto max-w-280">
                <Reveal>
                  <SourceToOutput intentKey={page.intentKey} caption={page.sourceToOutput} />
                </Reveal>
                {page.proofBullets.length > 0 ? (
                  <div className="mt-10 md:mt-12">
                    <CheckRow items={page.proofBullets} />
                  </div>
                ) : null}
                {page.heroCrossLink ? <CrossLinkCard link={page.heroCrossLink} /> : null}
              </div>
            </section>
            {page.faqs.length > 0 ? <ContentFaq id="tool-faq-title" faqs={page.faqs} /> : null}
            {related.length > 0 ? <RelatedTools pages={related} cluster={page.cluster} /> : null}
          </>
        )}
      </MarketingPage>
    </>
  );
}

/** A pointer to a neighbouring tool (e.g. quizzes → written questions), under the proof points. */
function CrossLinkCard({ link }: { link: NonNullable<IntentLandingPageConfig["heroCrossLink"]> }) {
  return (
    <Card variant="flush" className="mx-auto mt-10 max-w-xl">
      <div className="flex flex-col gap-2 p-5 md:p-6">
        <p className="font-sans text-sm font-semibold">{link.label}</p>
        <p className="font-serif text-base leading-relaxed text-foreground/75">
          {link.description}
        </p>
        <Link
          to={link.path}
          className="inline-flex items-center gap-1.5 self-start font-sans text-sm font-semibold text-primary hover:underline"
        >
          {link.linkLabel}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </Card>
  );
}

function RelatedTools({
  pages,
  cluster,
}: {
  pages: IntentLandingPageConfig[];
  cluster: IntentLandingCluster;
}) {
  const { t } = useI18n();
  const accentLabel =
    cluster === "students"
      ? t("landing.content.relatedStudyTools")
      : t("landing.content.relatedResearchTools");
  return (
    <section aria-labelledby="related-title" className="px-6 pb-8">
      <div className="mx-auto max-w-280">
        <SectionHeading
          id="related-title"
          eyebrow={t("landing.content.relatedToolsEyebrow")}
          title={
            <>
              {t("landing.content.exploreOtherLead")} <Accent>{accentLabel}</Accent>
            </>
          }
        />
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((relatedPage) => (
            <li key={relatedPage.path}>
              <LinkCard
                to={relatedPage.path}
                title={relatedPage.navLabel}
                description={relatedPage.cardBlurb}
                {...getIntentTool(relatedPage.intentKey)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
