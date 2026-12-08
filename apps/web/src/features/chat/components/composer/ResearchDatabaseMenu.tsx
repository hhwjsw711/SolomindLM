import { useMemo } from "react";
import { useI18n } from "@/shared/i18n/useI18n";
import { ComposerRadioMenu } from "./ComposerRadioMenu";
import { RESEARCH_DATABASES, type ResearchDatabaseOption } from "./constants";

type ResearchDatabaseMenuProps = {
  value: ResearchDatabaseOption;
  onChange: (value: ResearchDatabaseOption) => void;
  disabled?: boolean;
};

export function ResearchDatabaseMenu({ value, onChange, disabled }: ResearchDatabaseMenuProps) {
  const { t } = useI18n();
  const options = useMemo(
    () =>
      RESEARCH_DATABASES.map((db) => ({
        ...db,
        title: t(`chat.researchDb.${db.id}`),
        description: t(`chat.researchDb.${db.id}Desc`),
      })),
    [t]
  );
  return (
    <ComposerRadioMenu
      heading={t("chat.researchDb.heading")}
      options={options}
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  );
}
