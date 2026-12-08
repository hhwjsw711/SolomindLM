import { useId } from "react";
import { Button } from "@/shared/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/shared/components/ui/toggle-group";
import { useI18n } from "@/shared/i18n/useI18n";
import { AcademicDiscoveryFiltersSection } from "../AcademicDiscoveryFiltersSection";
import {
  type FilterPatch,
  type FilterState,
  isDefaultFilters,
  RESULT_COUNT_OPTIONS,
  SORT_OPTIONS,
  TIME_RANGE_OPTIONS,
} from "./filterState";

interface DiscoveryFiltersProps {
  filters: FilterState;
  /** Applied against the latest state; `academic` is a partial that is merged, not replaced. */
  onChange: (patch: FilterPatch) => void;
  onReset: () => void;
}

export function DiscoveryFilters({ filters, onChange, onReset }: DiscoveryFiltersProps) {
  const { t } = useI18n();
  const timeRangeId = useId();
  const sortId = useId();
  const resultsId = useId();

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor={timeRangeId}>{t("discover.timeRange")}</FieldLabel>
        <Select
          value={filters.timeRange ?? "any"}
          onValueChange={(value) =>
            onChange({
              timeRange: value === "any" ? undefined : (value as FilterState["timeRange"]),
            })
          }
        >
          <SelectTrigger id={timeRangeId} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TIME_RANGE_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {t(`discover.time.${option.value}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field>
        <FieldLabel htmlFor={sortId}>{t("discover.sortBy")}</FieldLabel>
        <Select
          value={filters.sortBy}
          onValueChange={(value) => onChange({ sortBy: value as FilterState["sortBy"] })}
        >
          <SelectTrigger id={sortId} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {t(`discover.sort.${option.value}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field>
        <FieldLabel id={resultsId}>{t("discover.resultsCount")}</FieldLabel>
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          aria-labelledby={resultsId}
          value={String(filters.maxResults)}
          onValueChange={(value) => {
            if (value) onChange({ maxResults: Number(value) });
          }}
        >
          {RESULT_COUNT_OPTIONS.map((count) => (
            <ToggleGroupItem key={count} value={String(count)}>
              {count}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Field>

      {filters.sourceTypes.includes("academic") && (
        <AcademicDiscoveryFiltersSection
          academic={filters.academic}
          setAcademic={(patch) => onChange({ academic: patch })}
          showTopDivider
        />
      )}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={isDefaultFilters(filters)}
        onClick={onReset}
      >
        {t("discover.resetFilters")}
      </Button>
    </FieldGroup>
  );
}
