import { describe, expect, it } from "vitest";
import type { Note } from "@/shared/types/index";
import { getStudioGeneratingListLines } from "./studioGenerationLabels";

function makeGeneratingNote(currentStep?: string, progress?: number): Note {
  return {
    id: "n1",
    title: "Flashcards",
    preview: "",
    type: "flashcard",
    flashcards: [],
    status: "generating",
    metadata: {
      difficulty: "medium",
      cardCount: 0,
      currentStep,
      progress,
    },
  };
}

describe("getStudioGeneratingListLines", () => {
  it("localizes backend currentStep progress strings in zh-CN", () => {
    expect(getStudioGeneratingListLines(makeGeneratingNote("Initializing...", 5), "zh-CN")).toEqual(
      {
        primary: "正在初始化…",
        progressPercent: 5,
      }
    );
    expect(
      getStudioGeneratingListLines(
        makeGeneratingNote("Checking answers against your sources...", 80),
        "zh-CN"
      )
    ).toEqual({
      primary: "正在对照来源核对答案…",
      progressPercent: 80,
    });
    expect(
      getStudioGeneratingListLines(makeGeneratingNote("Synthesizing audio...", 65), "zh-CN")
    ).toEqual({
      primary: "正在合成音频…",
      progressPercent: 65,
    });
  });

  it("falls back to starting copy when currentStep is missing", () => {
    expect(getStudioGeneratingListLines(makeGeneratingNote(undefined, 0), "zh-CN")).toEqual({
      primary: "正在启动…",
      progressPercent: 0,
    });
    expect(
      getStudioGeneratingListLines(makeGeneratingNote("Loading documents...", 20), "en")
    ).toEqual({
      primary: "Loading documents...",
      progressPercent: 20,
    });
  });
});
