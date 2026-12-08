import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { I18nProvider } from "@/shared/i18n/I18nContext";
import { AnswerDemo, CitationTooltip, SourceSlideDemo } from "./CitationDemo";
import { PreviewWindow } from "./PreviewWindow";
import { LiteratureTableDemo, PrismaDemo } from "./ResearchDemo";
import { DueTodayDemo, FlashcardDemo, QuizDemo, WrittenQuestionDemo } from "./StudyDemo";

describe("landing demo cards i18n", () => {
  it("renders Chinese copy across all landing demo cards in zh-CN", () => {
    render(
      <I18nProvider initialLocale="zh-CN">
        <PreviewWindow />
        <CitationTooltip />
        <AnswerDemo />
        <SourceSlideDemo />
        <FlashcardDemo />
        <QuizDemo />
        <DueTodayDemo />
        <WrittenQuestionDemo />
        <LiteratureTableDemo />
        <PrismaDemo />
      </I18nProvider>
    );

    expect(screen.getByText("药理学 · 第 6 周")).toBeInTheDocument();
    expect(screen.getByText("针对你的资料提问…")).toBeInTheDocument();
    expect(screen.getByText("哪种受体会使支气管平滑肌舒张？")).toBeInTheDocument();
    expect(screen.getByText("重来")).toBeInTheDocument();
    expect(screen.getByText("简单")).toBeInTheDocument();
    expect(screen.getByText("哮喘患者中哪种 β 受体阻滞剂相对更安全？")).toBeInTheDocument();
    expect(screen.getByText("今日待复习")).toBeInTheDocument();
    expect(
      screen.getByText("请说明为什么非选择性 β 受体阻滞剂对哮喘患者具有风险。")
    ).toBeInTheDocument();
    expect(screen.getByText("哮喘中的 β 受体阻滞剂：文献综述")).toBeInTheDocument();
    expect(screen.getByText("PRISMA 筛选流程")).toBeInTheDocument();
    expect(screen.getByText("检索命中")).toBeInTheDocument();
  });

  it("preserves English copy across landing demo cards in en", () => {
    render(
      <I18nProvider initialLocale="en">
        <PreviewWindow />
        <FlashcardDemo />
        <QuizDemo />
        <LiteratureTableDemo />
        <PrismaDemo />
      </I18nProvider>
    );

    expect(screen.getByText("Pharmacology · Week 6")).toBeInTheDocument();
    expect(screen.getByText("Which receptor relaxes bronchial smooth muscle?")).toBeInTheDocument();
    expect(screen.getByText("Again")).toBeInTheDocument();
    expect(screen.getByText("Beta blockers in asthma: review")).toBeInTheDocument();
    expect(screen.getByText("PRISMA flow")).toBeInTheDocument();
  });
});
