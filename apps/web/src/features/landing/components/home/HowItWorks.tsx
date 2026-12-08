import { useI18n } from "@/shared/i18n/useI18n";
import { Beat } from "./Beat";
import { AnswerDemo, SourceSlideDemo } from "./demo/CitationDemo";
import { LiteratureTableDemo, PrismaDemo } from "./demo/ResearchDemo";
import { DueTodayDemo, FlashcardDemo, QuizDemo, WrittenQuestionDemo } from "./demo/StudyDemo";
import { AccentTitle, SectionHeading } from "./SectionHeading";

/*
 * Each picture is laid out on a 500px-wide box from md up (cards absolutely placed, overlapping only at
 * their corners) and stacks as a simple column on phones.
 */
function ReadVisual() {
  return (
    <div
      aria-hidden
      inert
      className="relative flex flex-col gap-4 md:mx-auto md:block md:h-134 md:max-w-125"
    >
      <AnswerDemo className="md:absolute md:top-0 md:left-0 md:w-80" />
      <SourceSlideDemo className="md:absolute md:top-56 md:right-0 md:w-76" />
    </div>
  );
}

function PractiseVisual() {
  return (
    <div
      aria-hidden
      inert
      className="relative flex flex-col gap-4 md:mx-auto md:block md:h-160 md:max-w-125"
    >
      <FlashcardDemo className="md:absolute md:top-0 md:left-0 md:w-64 md:-rotate-2" />
      <QuizDemo className="md:absolute md:top-6 md:right-0 md:w-56 md:rotate-2" />
      <DueTodayDemo className="hidden md:absolute md:top-128 md:left-3 md:block md:w-36 md:-rotate-3" />
      <WrittenQuestionDemo className="md:absolute md:top-76 md:right-0 md:w-84" />
    </div>
  );
}

function DeeperVisual() {
  return (
    <div
      aria-hidden
      inert
      className="relative flex flex-col gap-4 md:mx-auto md:block md:h-122 md:max-w-125"
    >
      <LiteratureTableDemo className="md:absolute md:top-0 md:left-0 md:w-full" />
      <PrismaDemo className="md:absolute md:top-70 md:right-4 md:w-48" />
    </div>
  );
}

export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section
      id="features"
      aria-labelledby="how-title"
      className="scroll-mt-20 px-6 pt-24 pb-10 md:pt-32 md:pb-16"
    >
      <div className="mx-auto max-w-280">
        <SectionHeading
          id="how-title"
          eyebrow={t("landing.how.eyebrow")}
          title={
            <>
              <AccentTitle
                lead={t("landing.how.titleLead")}
                accent={t("landing.how.titleAccent")}
              />
            </>
          }
          sub={t("landing.how.sub")}
        />
        <div className="mt-8 md:mt-12">
          <Beat
            number={1}
            label={t("landing.how.beat1.label")}
            title={t("landing.how.beat1.title")}
            body={t("landing.how.beat1.body")}
            points={[
              t("landing.how.beat1.point1"),
              t("landing.how.beat1.point2"),
              t("landing.how.beat1.point3"),
            ]}
            visual={<ReadVisual />}
          />
          <Beat
            flip
            number={2}
            label={t("landing.how.beat2.label")}
            title={t("landing.how.beat2.title")}
            body={t("landing.how.beat2.body")}
            points={[
              t("landing.how.beat2.point1"),
              t("landing.how.beat2.point2"),
              t("landing.how.beat2.point3"),
              t("landing.how.beat2.point4"),
            ]}
            visual={<PractiseVisual />}
          />
          <Beat
            number={3}
            label={t("landing.how.beat3.label")}
            title={t("landing.how.beat3.title")}
            body={t("landing.how.beat3.body")}
            points={[
              t("landing.how.beat3.point1"),
              t("landing.how.beat3.point2"),
              t("landing.how.beat3.point3"),
            ]}
            visual={<DeeperVisual />}
          />
        </div>
      </div>
    </section>
  );
}
