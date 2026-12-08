import { BookOpen, Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";
import { useI18n } from "@/shared/i18n/useI18n";

export function HomeEmptyState({ onCreateNotebook }: { onCreateNotebook: () => void }) {
  const { t } = useI18n();
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BookOpen />
        </EmptyMedia>
        <EmptyTitle>{t("home.emptyTitle")}</EmptyTitle>
        <EmptyDescription>{t("home.emptyDescription")}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onCreateNotebook}>
          <Plus />
          {t("home.newNotebook")}
        </Button>
      </EmptyContent>
    </Empty>
  );
}
