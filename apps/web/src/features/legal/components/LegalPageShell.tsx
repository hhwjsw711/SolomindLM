import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { LocaleToggleButton } from "@/shared/i18n/LocaleToggleButton";
import { useI18n } from "@/shared/i18n/useI18n";
import { SEOMeta } from "@/shared/seo/SEOMeta";
import { LEGAL_LAST_UPDATED } from "../legalMeta";

type LegalPageShellProps = {
  canonical: "/terms" | "/privacy";
  children: ReactNode;
};

export function LegalPageShell({ canonical, children }: LegalPageShellProps) {
  const { locale, t } = useI18n();
  const title = canonical === "/terms" ? t("legal.termsTitle") : t("legal.privacyTitle");
  const other =
    canonical === "/terms"
      ? { href: "/privacy", label: t("legal.privacyTitle") }
      : { href: "/terms", label: t("legal.termsTitle") };
  const dateMeta = LEGAL_LAST_UPDATED[canonical];
  const updatedLabel = locale === "zh-CN" ? dateMeta.labelZh : dateMeta.label;

  return (
    <>
      <SEOMeta
        pagePath={canonical}
        title={locale === "zh-CN" ? `${title} | Better Memory` : undefined}
      />
      <div className="min-h-screen bg-background text-foreground">
        <header className="sticky top-0 z-10 border-b border-border/80 bg-background/80 backdrop-blur-sm">
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-5 py-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4 shrink-0" aria-hidden />
              {t("legal.home")}
            </Link>
            <div className="flex items-center gap-3">
              <Link
                to={other.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {other.label}
              </Link>
              <LocaleToggleButton />
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-2xl px-5 py-10 md:py-14">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {t("legal.eyebrow")}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {t("legal.lastUpdated", { date: updatedLabel })}
          </p>
          <div className="mt-10 space-y-10 text-sm leading-relaxed md:text-sm">{children}</div>
        </main>
      </div>
    </>
  );
}
