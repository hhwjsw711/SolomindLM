import React from "react";
import { Link } from "react-router-dom";
import { getLocalizedToolPages } from "@/features/tools/toolPagesZh";
import { TOOLS_HUB_PATH } from "@/features/tools/toolsHubPage";
import { useI18n } from "@/shared/i18n/useI18n";
import { localizeIntentLandingPage, localizeSeoContentPage } from "../i18n/localizeLandingPages";
import { getIntentPagesByCluster } from "../intentLandingPages";
import { COMPARE_HUB_PATH, getComparisonPages, getGuidePages } from "../seoContentPages";

function FooterLinkColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <h3 className="mb-4 font-display text-sm font-bold text-foreground">{title}</h3>
      <ul className="space-y-2.5">{children}</ul>
    </nav>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        to={to}
        className="font-sans text-sm leading-snug text-muted-foreground transition-colors hover:text-foreground"
      >
        {children}
      </Link>
    </li>
  );
}

export const Footer: React.FC = () => {
  const { locale, t } = useI18n();
  const currentYear = new Date().getFullYear();
  const productLinks = [
    { label: t("landing.nav.features"), to: "/#features" },
    { label: t("landing.nav.pricing"), to: "/pricing" },
    { label: t("landing.nav.faq"), to: "/faq" },
  ] as const;
  const legalLinks = [
    { label: t("landing.footer.privacyPolicy"), to: "/privacy" },
    { label: t("landing.footer.terms"), to: "/terms" },
  ] as const;
  const studentPages = getIntentPagesByCluster("students").map((p) =>
    localizeIntentLandingPage(p, locale)
  );
  const researchPages = getIntentPagesByCluster("research").map((p) =>
    localizeIntentLandingPage(p, locale)
  );
  const freeToolPages = getLocalizedToolPages(locale);
  const comparisonPages = getComparisonPages().map((p) => localizeSeoContentPage(p, locale));
  const guidePages = getGuidePages().map((p) => localizeSeoContentPage(p, locale));

  return (
    <footer className="border-t border-border/50 px-6 pt-16 pb-10">
      <div className="mx-auto max-w-280">
        <div className="flex flex-col gap-6 border-b border-border/50 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-foreground"
            >
              <img src="/logo.png" alt="" className="size-8 shrink-0 object-contain" />
              Better Memory
            </Link>
            <p className="mt-4 max-w-sm font-serif text-sm leading-relaxed text-muted-foreground">
              {t("landing.footer.tagline")}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-6">
          <FooterLinkColumn title={t("landing.footer.product")}>
            {productLinks.map((link) => (
              <FooterLink key={link.to} to={link.to}>
                {link.label}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title={t("landing.footer.forStudents")}>
            <FooterLink to="/students">{t("landing.footer.allStudentTools")}</FooterLink>
            {studentPages.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title={t("landing.footer.forResearch")}>
            <FooterLink to="/research">{t("landing.footer.allResearchTools")}</FooterLink>
            {researchPages.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title={t("landing.footer.freeTools")}>
            <FooterLink to={TOOLS_HUB_PATH}>{t("landing.footer.allFreeTools")}</FooterLink>
            {freeToolPages.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title={t("landing.footer.compare")}>
            <FooterLink to={COMPARE_HUB_PATH}>{t("landing.footer.allComparisons")}</FooterLink>
            {comparisonPages.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title={t("landing.footer.company")}>
            {guidePages.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
            {legalLinks.map((link) => (
              <FooterLink key={link.to} to={link.to}>
                {link.label}
              </FooterLink>
            ))}
          </FooterLinkColumn>
        </div>

        <div className="mt-14 space-y-3 border-t border-border/50 pt-8 font-sans text-sm text-muted-foreground">
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
            <p>{t("landing.footer.copyright", { year: currentYear })}</p>
            <p>{t("landing.footer.madeFor")}</p>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground/85">
            {t("landing.footer.complianceLead")}
            {locale === "zh-CN" ? "" : " "}
            <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
              {t("landing.footer.privacyPolicy")}
            </Link>
            {locale === "zh-CN" ? "" : " "}
            {t("landing.footer.complianceAnd")}
            {locale === "zh-CN" ? "" : " "}
            <Link to="/terms" className="underline underline-offset-2 hover:text-foreground">
              {t("landing.footer.termsOfService")}
            </Link>
            {locale === "zh-CN" ? "。" : "."}
          </p>
        </div>
      </div>
    </footer>
  );
};
