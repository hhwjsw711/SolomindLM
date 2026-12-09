import { Plus, X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Switch } from "@/shared/components/ui/switch";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { useI18n } from "@/shared/i18n/useI18n";
import {
  type Count,
  type ExclusionReason,
  MAX_REASON_LABEL,
  MAX_REASONS,
  type MainCounts,
  newReason,
  type OtherCounts,
  type PrismaFlowState,
  type PrismaWarning,
  parseCount,
} from "../lib/prismaFlow";

type FieldDef<K> = { key: K; labelKey: TranslationKey };

const IDENTIFICATION_FIELDS: FieldDef<keyof MainCounts>[] = [
  { key: "databases", labelKey: "tools.prisma.field.databases" },
  { key: "registers", labelKey: "tools.prisma.field.registers" },
  { key: "duplicatesRemoved", labelKey: "tools.prisma.field.duplicatesRemoved" },
  { key: "automationRemoved", labelKey: "tools.prisma.field.automationRemoved" },
  { key: "otherRemoved", labelKey: "tools.prisma.field.otherRemoved" },
];

const SCREENING_FIELDS: FieldDef<keyof MainCounts>[] = [
  { key: "recordsScreened", labelKey: "tools.prisma.field.recordsScreened" },
  { key: "recordsExcluded", labelKey: "tools.prisma.field.recordsExcluded" },
  { key: "reportsSought", labelKey: "tools.prisma.field.reportsSought" },
  { key: "reportsNotRetrieved", labelKey: "tools.prisma.field.reportsNotRetrieved" },
  { key: "reportsAssessed", labelKey: "tools.prisma.field.reportsAssessed" },
];

const INCLUDED_FIELDS: FieldDef<keyof MainCounts>[] = [
  { key: "studiesIncluded", labelKey: "tools.prisma.field.studiesIncluded" },
  { key: "reportsIncluded", labelKey: "tools.prisma.field.reportsIncluded" },
];

const OTHER_FIELDS: FieldDef<keyof OtherCounts>[] = [
  { key: "websites", labelKey: "tools.prisma.field.websites" },
  { key: "organisations", labelKey: "tools.prisma.field.organisations" },
  { key: "citationSearching", labelKey: "tools.prisma.field.citationSearching" },
  { key: "reportsSought", labelKey: "tools.prisma.field.reportsSought" },
  { key: "reportsNotRetrieved", labelKey: "tools.prisma.field.reportsNotRetrieved" },
  { key: "reportsAssessed", labelKey: "tools.prisma.field.reportsAssessed" },
];

type CountFieldProps = {
  id: string;
  label: string;
  value: Count;
  onChange: (value: Count) => void;
  warning?: string;
};

/** Calls `onChange` only for a valid count; other input leaves the field as it was. */
function applyCount(input: string, onChange: (value: Count) => void) {
  const count = parseCount(input);
  if (count !== undefined) onChange(count);
}

function CountField({ id, label, value, onChange, warning }: CountFieldProps) {
  const warningId = `${id}-warning`;
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        placeholder="n"
        value={value ?? ""}
        onChange={(event) => applyCount(event.target.value, onChange)}
        aria-describedby={warning ? warningId : undefined}
      />
      {/* Always mounted so a warning that appears while typing is announced. */}
      <p
        id={warningId}
        aria-live="polite"
        className={warning ? "text-sm text-warning-muted-foreground" : "sr-only"}
      >
        {warning}
      </p>
    </div>
  );
}

type ReasonsEditorProps = {
  /** Distinguishes accessible names for the "other methods" column ("Other methods reason 1"). */
  otherMethodsColumn?: boolean;
  reasons: ExclusionReason[];
  onChange: (reasons: ExclusionReason[]) => void;
};

function ReasonsEditor({ otherMethodsColumn, reasons, onChange }: ReasonsEditorProps) {
  const { t } = useI18n();
  const name = (index: number) =>
    otherMethodsColumn
      ? t("tools.prisma.otherReasonAria", { index: index + 1 })
      : t("tools.prisma.reasonAria", { index: index + 1 });
  const update = (id: string, patch: Partial<ExclusionReason>) =>
    onChange(reasons.map((reason) => (reason.id === id ? { ...reason, ...patch } : reason)));

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground">{t("tools.prisma.excludedWithReasons")}</p>
      {reasons.map((reason, index) => (
        <div key={reason.id} className="flex items-center gap-2">
          <Input
            aria-label={name(index)}
            placeholder={t("tools.prisma.reasonPlaceholder", { index: index + 1 })}
            maxLength={MAX_REASON_LABEL}
            value={reason.label}
            onChange={(event) => update(reason.id, { label: event.target.value })}
          />
          <Input
            aria-label={t("tools.prisma.reasonCountAria", { name: name(index) })}
            className="w-24 shrink-0"
            inputMode="numeric"
            autoComplete="off"
            placeholder="n"
            value={reason.count ?? ""}
            onChange={(event) =>
              applyCount(event.target.value, (count) => update(reason.id, { count }))
            }
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t("tools.prisma.removeReasonAria", { name: name(index).toLowerCase() })}
            onClick={() => onChange(reasons.filter((r) => r.id !== reason.id))}
          >
            <X />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={reasons.length >= MAX_REASONS}
        onClick={() => onChange([...reasons, newReason()])}
      >
        <Plus /> {t("tools.prisma.addReason")}
      </Button>
    </div>
  );
}

function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-4">
      <legend className="font-display text-lg font-semibold text-foreground">{legend}</legend>
      {children}
    </fieldset>
  );
}

type PrismaFormProps = {
  state: PrismaFlowState;
  warnings: PrismaWarning[];
  onChange: (state: PrismaFlowState) => void;
};

export function PrismaForm({ state, warnings, onChange }: PrismaFormProps) {
  const { t } = useI18n();
  // Typed so a misspelled or renamed warning field fails to compile instead of hiding the warning.
  const warningFor = (field: PrismaWarning["field"] | keyof MainCounts) =>
    warnings.find((w) => w.field === field)?.message;
  const setMain = (key: keyof MainCounts, value: Count) =>
    onChange({ ...state, main: { ...state.main, [key]: value } });
  const setOther = (key: keyof OtherCounts, value: Count) =>
    onChange({ ...state, other: { ...state.other, [key]: value } });

  const mainFields = (fields: FieldDef<keyof MainCounts>[]) => (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map(({ key, labelKey }) => (
        <CountField
          key={key}
          id={`prisma-${key}`}
          label={t(labelKey)}
          value={state.main[key]}
          onChange={(value) => setMain(key, value)}
          warning={warningFor(key)}
        />
      ))}
    </div>
  );

  return (
    <form
      className="space-y-8"
      aria-label={t("tools.prisma.formAria")}
      onSubmit={(e) => e.preventDefault()}
    >
      <Group legend={t("tools.prisma.group.identification")}>
        {mainFields(IDENTIFICATION_FIELDS)}
      </Group>
      <Group legend={t("tools.prisma.group.screening")}>
        {mainFields(SCREENING_FIELDS)}
        <ReasonsEditor
          reasons={state.reasons}
          onChange={(reasons) => onChange({ ...state, reasons })}
        />
      </Group>

      <div className="flex items-center gap-3">
        <Switch
          id="prisma-other-methods"
          checked={state.otherMethods}
          onCheckedChange={(otherMethods) => onChange({ ...state, otherMethods })}
        />
        <Label htmlFor="prisma-other-methods">{t("tools.prisma.includeOther")}</Label>
      </div>
      {state.otherMethods ? (
        <Group legend={t("tools.prisma.group.otherMethods")}>
          <div className="grid gap-4 sm:grid-cols-2">
            {OTHER_FIELDS.map(({ key, labelKey }) => (
              <CountField
                key={key}
                id={`prisma-other-${key}`}
                label={t(labelKey)}
                value={state.other[key]}
                onChange={(value) => setOther(key, value)}
                warning={key === "reportsAssessed" ? warningFor("otherReportsAssessed") : undefined}
              />
            ))}
          </div>
          <ReasonsEditor
            otherMethodsColumn
            reasons={state.otherReasons}
            onChange={(otherReasons) => onChange({ ...state, otherReasons })}
          />
        </Group>
      ) : null}

      <Group legend={t("tools.prisma.group.included")}>{mainFields(INCLUDED_FIELDS)}</Group>
    </form>
  );
}
