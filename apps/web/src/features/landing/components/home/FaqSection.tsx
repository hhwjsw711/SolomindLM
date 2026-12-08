import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/shared/i18n/useI18n";
import { getLocalizedHomepageFaqs } from "../../faqRegistry";
import { FaqList } from "../FaqList";
import { Reveal } from "./Reveal";
import { AccentTitle, SectionHeading } from "./SectionHeading";

/** Renders every LANDING_FAQS entry: the FAQ structured data uses the same list. */
export function FaqSection() {
  const { locale, t } = useI18n();
  const faqs = getLocalizedHomepageFaqs(locale);
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-280 grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <SectionHeading
            id="faq-title"
            align="start"
            eyebrow={t("landing.faq.eyebrow")}
            title={
              <>
                <AccentTitle
                  lead={t("landing.faq.titleLead")}
                  accent={t("landing.faq.titleAccent")}
                />
              </>
            }
          />
          <Reveal>
            <p className="mt-4 font-serif text-base leading-relaxed text-foreground/70">
              {t("landing.faq.contactPrefix")}{" "}
              <a
                href="mailto:support@better-memory.com"
                className="font-medium text-primary hover:underline"
              >
                support@better-memory.com
              </a>
              {t("landing.faq.contactSuffix")}
            </p>
            <Link
              to="/faq"
              className="mt-5 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-primary hover:underline"
            >
              {t("landing.faq.seeAll")}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-8">
          <FaqList faqs={faqs} defaultOpenIndex={0} />
        </Reveal>
      </div>
    </section>
  );
}
