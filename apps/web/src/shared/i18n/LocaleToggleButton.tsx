import { Globe } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { useI18n } from "./useI18n";

/** Compact English / 简体中文 switcher for public pages (landing nav, mobile drawer). */
export function LocaleToggleButton({ className }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();
  const isZh = locale === "zh-CN";
  const nextLocale = isZh ? "en" : "zh-CN";

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={className}
      aria-label={isZh ? t("i18n.switchToEn") : t("i18n.switchToZh")}
      onClick={() => setLocale(nextLocale)}
    >
      <Globe aria-hidden />
      <span>{isZh ? "EN" : "中文"}</span>
    </Button>
  );
}
