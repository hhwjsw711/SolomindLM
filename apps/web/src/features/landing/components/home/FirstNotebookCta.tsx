import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { useI18n } from "@/shared/i18n/useI18n";
import { NewNotebookDemo } from "./demo/NewNotebookDemo";
import { Reveal } from "./Reveal";
import { AccentTitle, SectionHeading } from "./SectionHeading";

export function FirstNotebookCta({
  onGetStarted,
  body,
  ctaLabel,
}: {
  onGetStarted: () => void;
  body?: string;
  ctaLabel?: string;
}) {
  const { t } = useI18n();
  const resolvedBody = body ?? t("landing.cta.defaultBody");
  const resolvedCta = ctaLabel ?? t("landing.cta.defaultCta");
  return (
    <section aria-labelledby="cta-title" className="px-6 pt-8 pb-28 md:pb-32">
      <div className="mx-auto grid max-w-280 grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-7">
          <SectionHeading
            id="cta-title"
            align="start"
            eyebrow={t("landing.cta.eyebrow")}
            title={
              <>
                <AccentTitle
                  lead={t("landing.cta.titleLead")}
                  accent={t("landing.cta.titleAccent")}
                />
              </>
            }
          />
          <Reveal>
            <p className="mt-5 max-w-lg font-serif text-lg leading-relaxed text-foreground/70">
              {resolvedBody}
            </p>
            <Button size="lg" className="mt-8" onClick={onGetStarted}>
              {resolvedCta}
              <ArrowRight aria-hidden />
            </Button>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-5">
          <NewNotebookDemo />
        </Reveal>
      </div>
    </section>
  );
}
