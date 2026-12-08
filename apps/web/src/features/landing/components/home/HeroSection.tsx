import { Button } from "@/shared/components/ui/button";
import { useI18n } from "@/shared/i18n/useI18n";
import { cn } from "@/shared/utils/cn";
import { FinePrint } from "./FinePrint";
import { NotebookPreview } from "./NotebookPreview";
import { Accent } from "./SectionHeading";
import { scrollToSection } from "./scrollToSection";

export function HeroSection({ onGetStarted }: { onGetStarted: () => void }) {
  const { locale, t } = useI18n();
  const isZh = locale === "zh-CN";
  const finePrint = [t("landing.hero.freePlanLine"), t("landing.hero.worksWithCourse")] as const;
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-20 lg:pt-36 lg:pb-28">
      <div aria-hidden className="landing-paper pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-300 grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-8">
          <h1
            className={cn(
              "font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl",
              isZh ? "xl:text-5xl" : "xl:text-hero"
            )}
          >
            {t("landing.hero.headlineLead")}
            {isZh ? null : " "}
            <span className={isZh ? "block" : "lg:block"}>
              <Accent>{t("landing.hero.headlineAccent")}</Accent>
            </span>
          </h1>
          <p className="mt-6 max-w-md font-serif text-lg leading-relaxed text-foreground/75">
            {t("landing.hero.description")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={onGetStarted}>
              {t("landing.hero.startFree")}
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollToSection("features")}>
              {t("landing.hero.howItWorks")}
            </Button>
          </div>
          <FinePrint lines={finePrint} className="mt-5" />
        </div>
        <div className="lg:col-span-7">
          <NotebookPreview />
        </div>
      </div>
    </section>
  );
}
