import { useI18n } from "@/shared/i18n/useI18n";
import { Flashcard } from "@/shared/types";
import { cn } from "@/shared/utils/cn";

interface ProficiencyBadgeProps {
  card: Flashcard;
}

/**
 * Compact study status for the flashcard header (no pill chrome).
 */
export function ProficiencyBadge({ card }: ProficiencyBadgeProps) {
  const { t } = useI18n();
  const proficiency = card.proficiency;
  const interval = proficiency?.interval || 0;
  const streak = proficiency?.streak || 0;

  let label: string;
  let dotClass: string;

  if (interval >= 21) {
    label = t("studio.flashcard.proficiency.mastered");
    dotClass = "bg-success";
  } else if (interval >= 7) {
    label = t("studio.flashcard.proficiency.learning");
    dotClass = "bg-info";
  } else if (streak >= 3) {
    label = t("studio.flashcard.proficiency.streak", { days: streak });
    dotClass = "bg-warning";
  } else if (proficiency?.totalReviews && proficiency.totalReviews > 0) {
    const accuracy = proficiency.correctCount / proficiency.totalReviews;
    if (accuracy >= 0.7) {
      label = t("studio.flashcard.proficiency.progressing");
      dotClass = "bg-primary";
    } else {
      label = t("studio.flashcard.proficiency.learning");
      dotClass = "bg-info";
    }
  } else {
    label = t("studio.flashcard.proficiency.new");
    dotClass = "bg-muted-foreground/50";
  }

  return (
    <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
      <span className={cn("size-1.5 shrink-0 rounded-full", dotClass)} aria-hidden />
      <span>{label}</span>
    </span>
  );
}
