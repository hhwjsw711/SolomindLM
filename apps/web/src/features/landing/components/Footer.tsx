import React from "react";
import { Link } from "react-router-dom";
import { FREE_TOOL_PAGES } from "@/features/tools/toolPages";
import { TOOLS_HUB_PATH } from "@/features/tools/toolsHubPage";
import { getIntentPagesByCluster } from "../intentLandingPages";
import { COMPARE_HUB_PATH, getComparisonPages, getGuidePages } from "../seoContentPages";

const FOOTER_TAGLINE = "An AI study and research partner that works from the material you give it.";

const PRODUCT_LINKS = [
  { label: "Features", to: "/#features" },
  { label: "Pricing", to: "/pricing" },
  { label: "FAQ", to: "/faq" },
] as const;

const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
] as const;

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
  const currentYear = new Date().getFullYear();
  const studentPages = getIntentPagesByCluster("students");
  const researchPages = getIntentPagesByCluster("research");
  const comparisonPages = getComparisonPages();
  const guidePages = getGuidePages();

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
              {FOOTER_TAGLINE}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-6">
          <FooterLinkColumn title="Product">
            {PRODUCT_LINKS.map((link) => (
              <FooterLink key={link.to} to={link.to}>
                {link.label}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title="For students">
            <FooterLink to="/students">All student tools</FooterLink>
            {studentPages.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title="For research">
            <FooterLink to="/research">All research tools</FooterLink>
            {researchPages.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title="Free tools">
            <FooterLink to={TOOLS_HUB_PATH}>All free tools</FooterLink>
            {FREE_TOOL_PAGES.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title="Compare">
            <FooterLink to={COMPARE_HUB_PATH}>All comparisons</FooterLink>
            {comparisonPages.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
          </FooterLinkColumn>

          <FooterLinkColumn title="Company">
            {guidePages.map((page) => (
              <FooterLink key={page.path} to={page.path}>
                {page.navLabel}
              </FooterLink>
            ))}
            {LEGAL_LINKS.map((link) => (
              <FooterLink key={link.to} to={link.to}>
                {link.label}
              </FooterLink>
            ))}
          </FooterLinkColumn>
        </div>

        <div className="mt-14 space-y-3 border-t border-border/50 pt-8 font-sans text-sm text-muted-foreground">
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
            <p>Copyright &copy; {currentYear} Better Memory. All rights reserved.</p>
            <p>Made for people who'd rather understand it.</p>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground/85">
            Better Memory is an AI study and research workspace for PDFs, notes, and academic
            sources. Google Sign-In is used solely for user authentication in compliance with the
            Google APIs Terms of Service and Google API Services User Data Policy (including Limited
            Use requirements). Better Memory does not generate, edit, host, or distribute
            AI-generated non-consensual intimate imagery (AI NCII) and does not use Google APIs for
            AI NCII. See our{" "}
            <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link to="/terms" className="underline underline-offset-2 hover:text-foreground">
              Terms of Service
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};
