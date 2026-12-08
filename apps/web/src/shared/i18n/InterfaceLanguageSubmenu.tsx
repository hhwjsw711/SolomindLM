import { Languages } from "lucide-react";
import type React from "react";
import {
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { parseLocale, SUPPORTED_UI_LOCALES } from "./locales";
import { useI18n } from "./useI18n";

/** Interface-language submenu; must render inside a DropdownMenuContent. */
export const InterfaceLanguageSubmenu: React.FC = () => {
  const { locale, setLocale, t } = useI18n();

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        <Languages />
        {t("account.interfaceLanguage")}
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent collisionPadding={8}>
        <DropdownMenuRadioGroup
          value={locale}
          onValueChange={(value) => {
            const parsed = parseLocale(value);
            if (parsed) setLocale(parsed);
          }}
        >
          {SUPPORTED_UI_LOCALES.map((supported) => (
            <DropdownMenuRadioItem key={supported.code} value={supported.code}>
              {supported.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
};
