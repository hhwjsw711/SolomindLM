import {
  countWords,
  FREE_FLASHCARD_MAX_PDF_PAGES,
  FREE_FLASHCARD_MAX_WORDS,
  FREE_FLASHCARD_MIN_WORDS,
} from "@convex/_lib/freeToolBounds";
import { FileText, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { Spinner } from "@/shared/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Textarea } from "@/shared/components/ui/textarea";
import { useI18n } from "@/shared/i18n/useI18n";
import { extractPdfText } from "../lib/extractPdfText";

export type SourceState = { text: string; label: string };

type Tab = "pdf" | "paste";

type PdfStatus =
  | { kind: "idle" }
  | { kind: "reading" }
  | { kind: "ready"; source: SourceState; note?: string }
  | { kind: "error"; message: string };

const PASTED_LABEL = "Pasted notes";

function pastedSource(value: string, words: number): SourceState | null {
  return words >= FREE_FLASHCARD_MIN_WORDS ? { text: value, label: PASTED_LABEL } : null;
}

const isFileDrag = (event: DragEvent) => event.dataTransfer?.types.includes("Files") ?? false;

/** Swallow file drops that miss the drop zone; the browser would otherwise open the file in the tab. */
function useBlockStrayFileDrops() {
  useEffect(() => {
    const block = (event: DragEvent) => {
      if (isFileDrag(event)) event.preventDefault();
    };
    window.addEventListener("dragover", block);
    window.addEventListener("drop", block);
    return () => {
      window.removeEventListener("dragover", block);
      window.removeEventListener("drop", block);
    };
  }, []);
}

/** PDF upload (text read in the browser) or pasted notes; reports the active tab's usable source. */
export function SourceInput({ onChange }: { onChange: (source: SourceState | null) => void }) {
  const { t } = useI18n();
  const fileInput = useRef<HTMLInputElement>(null);
  const [pasted, setPasted] = useState("");
  // Counted once per edit: the regex scans the whole text, which can be ~200k characters.
  const [pastedWords, setPastedWords] = useState(0);
  const [pdfStatus, setPdfStatus] = useState<PdfStatus>({ kind: "idle" });
  const [dragging, setDragging] = useState(false);
  // dragenter/dragleave also fire for the button's children; count to know when the file truly left.
  const dragDepth = useRef(0);
  useBlockStrayFileDrops();
  // A slow extraction must not overwrite a newer drop, or the pasted source after a tab switch.
  const readSeq = useRef(0);
  const activeTab = useRef<Tab>("pdf");

  const readPdf = async (file: File) => {
    const seq = ++readSeq.current;
    setPdfStatus({ kind: "reading" });
    if (activeTab.current === "pdf") onChange(null);
    try {
      const { text, pagesRead, totalPages } = await extractPdfText(file);
      if (seq !== readSeq.current) return;
      if (countWords(text) < FREE_FLASHCARD_MIN_WORDS) {
        setPdfStatus({
          kind: "error",
          message:
            "We couldn't find enough text in this PDF. It may be scanned. Paste the text instead, or sign up free to use OCR.",
        });
        return;
      }
      const source = { text, label: file.name };
      const note =
        totalPages > pagesRead ? `Read the first ${pagesRead} of ${totalPages} pages.` : undefined;
      setPdfStatus({ kind: "ready", source, note });
      if (activeTab.current === "pdf") onChange(source);
    } catch {
      if (seq !== readSeq.current) return;
      setPdfStatus({ kind: "error", message: "That file couldn't be opened as a PDF." });
    }
  };

  const updatePasted = (value: string) => {
    const words = countWords(value);
    setPasted(value);
    setPastedWords(words);
    onChange(pastedSource(value, words));
  };

  // Switching tabs hands back the source the newly shown tab already holds.
  const switchTab = (tab: string) => {
    activeTab.current = tab as Tab;
    if ((tab as Tab) === "pdf") onChange(pdfStatus.kind === "ready" ? pdfStatus.source : null);
    else onChange(pastedSource(pasted, pastedWords));
  };

  return (
    <Tabs defaultValue="pdf" className="w-full" onValueChange={switchTab}>
      <TabsList>
        <TabsTrigger value="pdf">{t("tools.sourceInput.uploadPdf")}</TabsTrigger>
        <TabsTrigger value="paste">{t("tools.sourceInput.pasteNotes")}</TabsTrigger>
      </TabsList>

      <TabsContent value="pdf" className="mt-4">
        <div className="space-y-3">
          <input
            ref={fileInput}
            type="file"
            accept="application/pdf,.pdf"
            className="sr-only"
            tabIndex={-1}
            aria-label={t("tools.sourceInput.choosePdfAria")}
            onChange={(event) => {
              const file = event.target.files?.[0];
              // Clear so choosing the same file again still fires a change.
              event.target.value = "";
              if (file) void readPdf(file);
            }}
          />
          <Button
            type="button"
            variant="dropzone"
            size="lg"
            className="h-32 w-full flex-col"
            data-dragging={dragging}
            onClick={() => fileInput.current?.click()}
            onDragEnter={(event) => {
              event.preventDefault();
              dragDepth.current += 1;
              setDragging(true);
            }}
            onDragOver={(event) => event.preventDefault()}
            onDragLeave={() => {
              dragDepth.current = Math.max(0, dragDepth.current - 1);
              if (dragDepth.current === 0) setDragging(false);
            }}
            onDrop={(event) => {
              event.preventDefault();
              dragDepth.current = 0;
              setDragging(false);
              const file = event.dataTransfer.files?.[0];
              if (file) void readPdf(file);
            }}
          >
            {pdfStatus.kind === "reading" ? (
              <Spinner />
            ) : pdfStatus.kind === "ready" ? (
              <FileText />
            ) : (
              <Upload />
            )}
            <span>
              {dragging
                ? t("tools.sourceInput.dropToRead")
                : pdfStatus.kind === "ready"
                  ? pdfStatus.source.label
                  : pdfStatus.kind === "reading"
                    ? t("tools.sourceInput.readingPdf")
                    : t("tools.sourceInput.dropOrClick")}
            </span>
            <span className="text-xs font-normal text-muted-foreground">
              {t("tools.sourceInput.pdfHint", { maxPages: FREE_FLASHCARD_MAX_PDF_PAGES })}
            </span>
          </Button>
          {pdfStatus.kind === "ready" && pdfStatus.note ? (
            <p className="text-sm text-muted-foreground">{pdfStatus.note}</p>
          ) : null}
          {pdfStatus.kind === "error" ? (
            <Alert variant="warning">
              <AlertDescription>{pdfStatus.message}</AlertDescription>
            </Alert>
          ) : null}
        </div>
      </TabsContent>

      <TabsContent value="paste" className="mt-4">
        <div className="space-y-2">
          <Textarea
            value={pasted}
            onChange={(event) => updatePasted(event.target.value)}
            placeholder={t("tools.sourceInput.pastePlaceholder")}
            className="min-h-48"
            aria-label={t("tools.sourceInput.pasteAria")}
          />
          <p className="text-sm text-muted-foreground">
            {t("tools.sourceInput.wordCount", { count: pastedWords.toLocaleString() })}
            {pastedWords > 0 && pastedWords < FREE_FLASHCARD_MIN_WORDS
              ? t("tools.sourceInput.addMoreWords", {
                  remaining: FREE_FLASHCARD_MIN_WORDS - pastedWords,
                })
              : pastedWords > FREE_FLASHCARD_MAX_WORDS
                ? t("tools.sourceInput.firstWordsUsed", {
                    max: FREE_FLASHCARD_MAX_WORDS.toLocaleString(),
                  })
                : ""}
          </p>
        </div>
      </TabsContent>
    </Tabs>
  );
}
