import { calculateNextReview, initializeProficiency } from "@convex/_lib/srsScheduling";
import type { UiLocale } from "@/shared/i18n/locales";
import type { Flashcard } from "@/shared/types";

const MS_MIN = 60_000;
const MS_HOUR = 3_600_000;
const MS_DAY = 24 * MS_HOUR;

export type SrsRating = "again" | "hard" | "good" | "easy";

/**
 * Human-readable time until next review (matches convex/_lib/srsScheduling.ts).
 */
function formatIntervalUntilNextReview(deltaMs: number, locale: UiLocale = "en"): string {
  const zh = locale === "zh-CN";
  if (!Number.isFinite(deltaMs) || deltaMs <= 0) {
    return zh ? "即将到期" : "Due soon";
  }

  const minutes = Math.ceil(deltaMs / MS_MIN);
  if (minutes < 90) {
    const n = Math.max(1, minutes);
    return zh ? `${n} 分钟后` : `in ${n} min`;
  }

  const hours = Math.round(deltaMs / MS_HOUR);
  if (hours < 48) {
    return zh ? `${hours} 小时后` : `in ${hours} h`;
  }

  const days = Math.round(deltaMs / MS_DAY);
  if (days < 14) {
    return zh ? `${days} 天后` : `in ${days} day${days === 1 ? "" : "s"}`;
  }

  if (days < 56) {
    const weeks = Math.round(deltaMs / (7 * MS_DAY));
    return zh ? `${weeks} 周后` : `in ${weeks} wk`;
  }

  const months = Math.round(days / 30);
  const m = Math.max(1, months);
  return zh ? `${m} 个月后` : `in ${m} mo`;
}

/**
 * Subtitle for a rating button: time until this card would be due if you chose that rating.
 */
export function srsSubtextForRating(
  proficiency: Flashcard["proficiency"] | undefined,
  rating: SrsRating,
  locale: UiLocale = "en"
): string {
  const base = proficiency ?? initializeProficiency();
  const { nextReviewDate } = calculateNextReview(
    {
      interval: base.interval,
      easeFactor: base.easeFactor,
      phase: base.phase,
      learningStep: base.learningStep,
      totalReviews: base.totalReviews,
    },
    rating
  );
  return formatIntervalUntilNextReview(nextReviewDate - Date.now(), locale);
}
