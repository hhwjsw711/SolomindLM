import { ChevronDown, FolderPlus, Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/shared/components/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { useI18n } from "@/shared/i18n/useI18n";

/** Primary create action; folders are secondary, so they live in the attached menu. */
export function CreateMenuButton({
  onCreateNotebook,
  onCreateFolder,
}: {
  onCreateNotebook: () => void;
  onCreateFolder: () => void;
}) {
  const { t } = useI18n();
  return (
    <ButtonGroup>
      <Button
        data-onboarding="create-notebook-button"
        aria-label={t("home.newNotebook")}
        onClick={onCreateNotebook}
      >
        <Plus />
        <span className="sm:hidden">{t("home.newShort")}</span>
        <span className="hidden sm:inline">{t("home.newNotebook")}</span>
      </Button>
      <ButtonGroupSeparator tone="primary" />
      {/* modal={false}: the item opens a dialog (see CardActionsMenu). */}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button size="icon" aria-label={t("home.moreCreateOptions")} className="h-auto">
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={onCreateFolder}>
            <FolderPlus />
            {t("home.newFolder")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
