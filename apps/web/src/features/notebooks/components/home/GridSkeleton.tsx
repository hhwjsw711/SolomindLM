import { Skeleton } from "@/shared/components/ui/skeleton";
import { useI18n } from "@/shared/i18n/useI18n";
import { GRID_CLASS } from "./gridClass";

export function GridSkeleton({ count = 8 }: { count?: number }) {
  const { t } = useI18n();
  return (
    <div
      className={GRID_CLASS}
      role="status"
      aria-busy="true"
      aria-label={t("notebooks.loadingAria")}
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
        >
          <Skeleton className="h-16 w-full sm:h-24" />
          <div className="flex flex-col gap-2 p-3 sm:p-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
