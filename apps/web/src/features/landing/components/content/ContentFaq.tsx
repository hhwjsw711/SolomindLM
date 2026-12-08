import type { ReactNode } from "react";
import { useI18n } from "@/shared/i18n/useI18n";
import { FaqList, type FaqListItem } from "../FaqList";
import { Reveal } from "../home/Reveal";
import { AccentTitle, SectionHeading } from "../home/SectionHeading";

interface ContentFaqProps {
  faqs: FaqListItem[];
  title?: ReactNode;
  /** id for the heading, so the section can be `aria-labelledby` it. */
  id: string;
}

/** The home FAQ's two-column layout: heading on the left, questions on the right. */
export function ContentFaq({ faqs, title, id }: ContentFaqProps) {
  const { t } = useI18n();
  const resolvedTitle = title ?? (
    <>
      <AccentTitle lead={t("landing.faq.titleLead")} accent={t("landing.faq.titleAccent")} />
    </>
  );

  return (
    <section aria-labelledby={id} className="px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-280 grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <SectionHeading
            id={id}
            align="start"
            eyebrow={t("landing.faq.eyebrow")}
            title={resolvedTitle}
          />
        </div>
        <Reveal className="lg:col-span-8">
          <FaqList faqs={faqs} defaultOpenIndex={0} />
        </Reveal>
      </div>
    </section>
  );
}
