import { Check, FlaskConical, Layers, Shuffle, X } from "lucide-react";
import { useI18n } from "@/shared/i18n/useI18n";
import { cn } from "@/shared/utils/cn";
import { DemoLabel, DemoSurface } from "./DemoSurface";

const PAPERS_EN = [
  {
    title: "Cardioselective β-blockers in reactive airway disease",
    type: "Meta-analysis",
    icon: Layers,
    included: true,
  },
  { title: "Bisoprolol tolerance in mild asthma", type: "RCT", icon: Shuffle, included: true },
  {
    title: "Beta blockade and airway tone in dogs",
    type: "Animal study",
    icon: FlaskConical,
    included: false,
  },
] as const;

const PAPERS_ZH = [
  {
    title: "心脏选择性 β 受体阻滞剂用于气道高反应性疾病",
    type: "荟萃分析",
    icon: Layers,
    included: true,
  },
  {
    title: "比索洛尔在轻度哮喘患者中的耐受性",
    type: "随机对照试验",
    icon: Shuffle,
    included: true,
  },
  {
    title: "犬类模型中 β 受体阻滞与气道张力研究",
    type: "动物实验",
    icon: FlaskConical,
    included: false,
  },
] as const;

export function LiteratureTableDemo({ className }: { className?: string }) {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const papers = zh ? PAPERS_ZH : PAPERS_EN;
  return (
    <DemoSurface elevation="floating" className={cn("overflow-hidden", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-border/50 px-4 py-3">
        <p className="min-w-0 font-display text-sm font-bold">
          {zh ? "哮喘中的 β 受体阻滞剂：文献综述" : "Beta blockers in asthma: review"}
        </p>
        <p className="shrink-0 whitespace-nowrap font-sans text-xs text-muted-foreground">
          {zh ? "24 篇论文" : "24 papers"}
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full font-sans text-xs">
          <thead>
            <tr className="bg-muted text-left text-muted-foreground">
              <th className="px-3.5 py-2 font-semibold">{zh ? "论文" : "Paper"}</th>
              <th className="px-3.5 py-2 font-semibold max-sm:hidden">
                {zh ? "研究类型" : "Study type"}
              </th>
              <th className="px-3.5 py-2 font-semibold">{zh ? "筛选结论" : "Decision"}</th>
            </tr>
          </thead>
          <tbody>
            {papers.map((paper) => (
              <tr key={paper.title} className="border-b border-border/50 align-top last:border-b-0">
                <td className="px-3.5 py-2.5 font-serif text-xs leading-snug">{paper.title}</td>
                <td className="px-3.5 py-2.5 whitespace-nowrap text-foreground/75 max-sm:hidden">
                  <span className="inline-flex items-center gap-1">
                    <paper.icon className="size-3.5 text-info" />
                    {paper.type}
                  </span>
                </td>
                <td className="px-3.5 py-2.5">
                  {paper.included ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-success-muted px-2 py-0.5 font-semibold whitespace-nowrap text-success-muted-foreground">
                      <Check className="size-3" />
                      {zh ? "纳入" : "Included"}
                    </span>
                  ) : (
                    <>
                      <span className="inline-flex items-center gap-1 rounded-full bg-destructive-muted px-2 py-0.5 font-semibold whitespace-nowrap text-destructive-muted-foreground">
                        <X className="size-3" />
                        {zh ? "排除" : "Excluded"}
                      </span>
                      <span className="mt-1 block text-muted-foreground">
                        {zh ? "非人类受试者" : "Not human subjects"}
                      </span>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DemoSurface>
  );
}

const PRISMA_STEPS_EN = [
  { label: "Found", value: 214, className: "bg-info-muted" },
  { label: "Screened", value: 96, className: "bg-card ring-1 ring-hairline" },
  { label: "Included", value: 12, className: "bg-success-muted text-success-muted-foreground" },
] as const;

const PRISMA_STEPS_ZH = [
  { label: "检索命中", value: 214, className: "bg-info-muted" },
  { label: "完成初筛", value: 96, className: "bg-card ring-1 ring-hairline" },
  { label: "最终纳入", value: 12, className: "bg-success-muted text-success-muted-foreground" },
] as const;

export function PrismaDemo({ className }: { className?: string }) {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const steps = zh ? PRISMA_STEPS_ZH : PRISMA_STEPS_EN;
  return (
    <DemoSurface elevation="floating" className={cn("p-3.5", className)}>
      <DemoLabel>{zh ? "PRISMA 筛选流程" : "PRISMA flow"}</DemoLabel>
      <ol className="mt-2.5 flex flex-col gap-1">
        {steps.map((step, index) => (
          <li key={step.label} className="flex flex-col items-stretch gap-1">
            {index > 0 ? (
              <span className="text-center font-sans text-xs text-muted-foreground">↓</span>
            ) : null}
            <span
              className={cn(
                "flex items-center justify-between rounded-lg px-2.5 py-2 font-sans text-xs font-medium",
                step.className
              )}
            >
              {step.label}
              <span className="font-display text-base font-bold">{step.value}</span>
            </span>
          </li>
        ))}
      </ol>
    </DemoSurface>
  );
}
