import { ArrowUpRight, FileText } from "lucide-react";
import type { ReactNode } from "react";
import { useI18n } from "@/shared/i18n/useI18n";
import { cn } from "@/shared/utils/cn";
import { toneIcon } from "../tone";
import { DemoSurface } from "./DemoSurface";

/** Small numbered citation chip, matching the app's CitationChip. */
export function CitationChip({
  n,
  active = false,
  className,
}: {
  n: number;
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex size-4.5 items-center justify-center rounded-full font-sans text-xs font-bold align-baseline",
        active
          ? "bg-primary text-primary-foreground ring-2 ring-primary/35 ring-offset-1 ring-offset-background"
          : "bg-primary/15 text-primary",
        className
      )}
    >
      {n}
    </span>
  );
}

/** Highlighted passage in a quoted source. */
function Highlight({ children }: { children: ReactNode }) {
  return <mark className="rounded-xs bg-warning-muted px-1 text-foreground">{children}</mark>;
}

/** Hover card shown when a citation chip is clicked (preview hero + phones). */
export function CitationTooltip({
  className,
  arrowClassName,
}: {
  className?: string;
  arrowClassName?: string;
}) {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <DemoSurface
      elevation="floating"
      className={cn("relative w-72 p-3 text-left font-sans", className)}
    >
      <span
        aria-hidden
        className={cn(
          "absolute -top-1.5 left-6 size-3 rotate-45 border-t border-l border-border bg-card",
          arrowClassName
        )}
      />
      <div className="flex items-center gap-2 text-xs">
        <span className={toneIcon({ tone: "pdf", className: "size-6 rounded-md" })}>
          <FileText className="size-3.5" />
        </span>
        <span className="min-w-0">
          <span className="block truncate font-semibold">
            {zh ? "第 12 讲 · β 受体阻滞剂.pdf" : "Lecture 12 – Beta blockers.pdf"}
          </span>
          <span className="block text-muted-foreground">{zh ? "第 14 页幻灯片" : "Slide 14"}</span>
        </span>
        <CitationChip n={1} active className="ml-auto" />
      </div>
      <blockquote className="mt-2 font-serif text-xs leading-relaxed text-foreground/80">
        {zh ? (
          <>
            “非选择性药物会拮抗支气管平滑肌上的 β<sub>2</sub> 受体，
            <Highlight>可能在哮喘患者中诱发支气管痉挛</Highlight>。”
          </>
        ) : (
          <>
            “Non-selective agents antagonise β<sub>2</sub> receptors in bronchial smooth muscle and{" "}
            <Highlight>may precipitate bronchospasm in patients with asthma</Highlight>.”
          </>
        )}
      </blockquote>
      <p className="mt-2 flex items-center gap-1 border-t border-border/50 pt-2 text-xs font-semibold text-primary">
        {zh ? "在原文中查看" : "Open in source"} <ArrowUpRight className="size-3" />
      </p>
    </DemoSurface>
  );
}

/** "Read with it" beat: a short cited answer with citation 2 active. */
export function AnswerDemo({ className }: { className?: string }) {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <DemoSurface className={cn("p-5", className)}>
      <p className="ml-10 rounded-2xl rounded-br-sm bg-muted px-3.5 py-2.5 font-serif text-sm">
        {zh
          ? "为什么哮喘患者要避免使用 β 受体阻滞剂？"
          : "Why are beta blockers avoided in asthma?"}
      </p>
      <p className="mt-3.5 font-serif text-sm leading-relaxed">
        {zh ? (
          <>
            非选择性 β 受体阻滞剂会同时阻断气道中的 β<sub>2</sub> 受体，可能诱发支气管痉挛{" "}
            <CitationChip n={1} />
            。比索洛尔等心脏选择性药物的风险相对更低 <CitationChip n={2} active />。
          </>
        ) : (
          <>
            Non-selective beta blockers also block β<sub>2</sub> receptors in the airways. Blocking
            them can trigger bronchospasm <CitationChip n={1} />. Cardioselective drugs like
            bisoprolol carry less risk <CitationChip n={2} active />.
          </>
        )}
      </p>
    </DemoSurface>
  );
}

/** "Read with it" beat: the slide citation 2 points at, the cited line highlighted and pinned. */
export function SourceSlideDemo({ className }: { className?: string }) {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <DemoSurface elevation="floating" className={cn("overflow-hidden", className)}>
      <div className="flex items-center gap-2 border-b border-border/50 px-3.5 py-3 font-sans text-xs font-semibold">
        <span className={toneIcon({ tone: "pdf", className: "size-5.5 rounded-md" })}>
          <FileText className="size-3" />
        </span>
        <span className="min-w-0 truncate">
          {zh ? "第 12 讲 · β 受体阻滞剂.pdf" : "Lecture 12 – Beta blockers.pdf"}
        </span>
        <span className="ml-auto shrink-0 font-medium text-muted-foreground">
          {zh ? "第 15 页幻灯片" : "Slide 15"}
        </span>
      </div>
      <div className="m-3.5 rounded-xl bg-background p-4 ring-1 ring-hairline ring-inset">
        <h4 className="font-display text-sm font-bold">
          {zh ? "β 受体阻滞剂：药物选择" : "β-blockers: choosing an agent"}
        </h4>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-4 font-serif text-xs leading-relaxed text-foreground/80">
          <li>
            {zh
              ? "非选择性：普萘洛尔、纳多洛尔、噻吗洛尔"
              : "Non-selective: propranolol, nadolol, timolol"}
          </li>
          <li>
            <CitationChip n={2} active className="mr-1" />
            <Highlight>
              {zh ? (
                <>
                  比索洛尔等心脏选择性药物主要作用于 β<sub>1</sub> 受体，在哮喘患者中风险较低
                </>
              ) : (
                <>
                  Cardioselective agents such as bisoprolol act mainly on β<sub>1</sub>, so they
                  carry less risk in asthma
                </>
              )}
            </Highlight>
          </li>
          <li>
            {zh
              ? "小剂量起始，如出现喘息加重应及时评估调整"
              : "Start low and review if wheeze worsens"}
          </li>
        </ul>
      </div>
      <p className="flex items-center gap-1 px-3.5 pb-3.5 font-sans text-xs font-semibold text-primary">
        {zh ? "在原文中查看" : "Open in source"} <ArrowUpRight className="size-3" />
      </p>
    </DemoSurface>
  );
}
