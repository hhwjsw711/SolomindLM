import { Button } from "@/shared/components/ui/button";
import { useI18n } from "@/shared/i18n/useI18n";
import { SEOMeta } from "@/shared/seo/SEOMeta";
import { MarketingPage } from "./components/content/MarketingPage";
import { PageHero } from "./components/content/PageHero";
import { FaqList } from "./components/FaqList";
import { getLocalizedFaqCategoriesWithItems } from "./faqRegistry";

export function FaqPage() {
  const { locale, t } = useI18n();
  const categories = getLocalizedFaqCategoriesWithItems(locale);
  const closing = {
    body: t("landing.faqPage.closingBody"),
    ctaLabel: t("landing.faqPage.closingCta"),
  };

  return (
    <>
      <SEOMeta
        pagePath="/faq"
        title={locale === "en" ? "FAQ | Better Memory" : t("landing.faqPage.seoTitle")}
        description="Answers about Better Memory study tools, research workflows, pricing, privacy, and how to get started with notebooks and sources."
        keywords="Better Memory FAQ, study tools help, research assistant questions, pricing limits, AI learning"
      />
      <MarketingPage closing={closing}>
        {() => (
          <>
            <PageHero
              eyebrow={t("landing.faqPage.eyebrow")}
              title={t("landing.faqPage.title")}
              titleAccent={t("landing.faqPage.titleAccent")}
              lede={t("landing.faqPage.lede")}
            />
            <div className="px-6 pt-2">
              <nav aria-label={t("landing.faqPage.topicsAria")}>
                <ul className="flex flex-wrap justify-center gap-2">
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Button asChild variant="outline" size="sm">
                        <a href={`#${category.id}`}>{category.title}</a>
                      </Button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <section className="px-6 pt-12">
              {categories.map((category) => (
                <div
                  key={category.id}
                  id={category.id}
                  className="mx-auto grid max-w-280 scroll-mt-24 grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:gap-20"
                >
                  {/* The title stays in view beside a long list of questions. */}
                  <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                    <h2 className="font-display text-2xl font-bold">{category.title}</h2>
                    <p className="mt-3 font-serif text-base text-foreground/70">
                      {category.description}
                    </p>
                  </div>
                  <div className="lg:col-span-8">
                    <FaqList faqs={category.faqs} />
                  </div>
                </div>
              ))}
            </section>
          </>
        )}
      </MarketingPage>
    </>
  );
}
