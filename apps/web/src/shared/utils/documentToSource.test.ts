import { describe, expect, it } from "vitest";
import { documentToSource } from "./documentToSource";

const base = { _id: "d1", createdAt: 0, fileName: "https://arxiv.org/pdf/2310.11511" };

describe("documentToSource failureReason", () => {
  it("carries the stored reason for failed documents", () => {
    const source = documentToSource({
      ...base,
      fileType: "url",
      status: "failed",
      metadata: { error: "internal", userMessage: "We couldn't read the PDF at this link." },
    });
    expect(source.failureReason).toBe("We couldn't read the PDF at this link.");
  });

  it("ignores a stale reason once the document has processed", () => {
    const source = documentToSource({
      ...base,
      fileType: "url",
      status: "completed",
      metadata: { userMessage: "old failure" },
    });
    expect(source.failureReason).toBeUndefined();
  });

  it("carries the reason for paper records too", () => {
    const source = documentToSource({
      ...base,
      fileType: "paper_record",
      status: "failed",
      metadata: { userMessage: "Something went wrong while processing this source." },
    });
    expect(source.failureReason).toBe("Something went wrong while processing this source.");
  });

  it("carries the page-cap notice of a processed document", () => {
    const source = documentToSource({
      ...base,
      fileName: "Textbook.pdf",
      fileType: "file",
      status: "completed",
      metadata: { ocrNotice: "Only the first 30 pages of this file were read." },
    });
    expect(source.processingNotice).toBe("Only the first 30 pages of this file were read.");
  });

  it("shows no page-cap notice on a failed document", () => {
    const source = documentToSource({
      ...base,
      fileName: "Textbook.pdf",
      fileType: "file",
      status: "failed",
      metadata: { ocrNotice: "stale" },
    });
    expect(source.processingNotice).toBeUndefined();
  });

  it("carries a paper's full-text source", () => {
    const source = documentToSource({
      _id: "d1",
      fileName: "A paper",
      fileType: "paper_record",
      status: "completed",
      createdAt: 0,
      ingestionStatus: "ingested",
      fulltextStatus: "available",
      fullTextSource: { method: "oa_pdf", version: "acceptedVersion" },
      paperRecord: { doi: "10.1/x" },
    });
    expect(source.paper?.fullTextSource).toEqual({ method: "oa_pdf", version: "acceptedVersion" });
  });

  it("formats source date according to the requested UI locale", () => {
    const createdAt = Date.UTC(2026, 4, 15, 12, 0, 0);
    const enSource = documentToSource({ ...base, createdAt });
    const zhSource = documentToSource({ ...base, createdAt }, "zh-CN");
    expect(enSource.date).toBe(
      new Date(createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    );
    expect(zhSource.date).toBe(
      new Date(createdAt).toLocaleDateString("zh-CN", { month: "short", day: "numeric" })
    );
  });

  it("localizes stored failure reasons, OCR notices, and built-in guide title for zh-CN", () => {
    const failed = documentToSource(
      {
        ...base,
        status: "failed",
        metadata: { userMessage: "Something went wrong while processing this source." },
      },
      "zh-CN"
    );
    expect(failed.failureReason).toBe("处理此资料时发生错误。");

    const capped = documentToSource(
      {
        ...base,
        status: "completed",
        metadata: {
          ocrNotice:
            "Only the first 30 pages of this file were read (the Free plan limit per file). Split longer files into chapters, or upgrade to Pro to read up to 200 pages per file.",
        },
      },
      "zh-CN"
    );
    expect(capped.processingNotice).toContain("前 30 页");
    expect(capped.processingNotice).toContain("200 页");

    const guide = documentToSource(
      {
        ...base,
        fileType: "text",
        fileName: "Getting Started with Better Memory",
      },
      "zh-CN"
    );
    expect(guide.title).toBe("Better Memory 快速入门指南");
  });
});
