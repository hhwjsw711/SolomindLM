import type { Id } from "@convex/_generated/dataModel";
import { AlertCircle, Library } from "lucide-react";
import { useCallback, useId, useMemo, useRef, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/shared/components/ui/alert";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Checkbox } from "@/shared/components/ui/checkbox";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";
import { Field, FieldLabel } from "@/shared/components/ui/field";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/shared/components/ui/item";
import { Spinner } from "@/shared/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Textarea } from "@/shared/components/ui/textarea";
import { useI18n } from "@/shared/i18n/useI18n";
import { getUserFacingErrorMessage } from "@/shared/utils/errorParser";
import { splitNewPapers } from "../../lib/paperDedupe";
import {
  useBulkUpload,
  useGetExistingPapers,
  useParseBibliography,
} from "../../services/documentsApi";
import { PaperFileDrop } from "./PaperFileDrop";
import { type StepFormProps, useReportBusy } from "./types";

interface ParsedPaper {
  title: string;
  authors: string[];
  abstract?: string;
  doi?: string;
  venue?: string;
  publicationYear?: number;
  isOa?: boolean;
  sourceType?: string;
}

interface ParseStats {
  total: number;
  withDoi: number;
  withoutDoi: number;
  malformed: number;
}

interface BibtexImportFormProps extends StepFormProps {
  notebookId: Id<"notebooks">;
}

const detectFormat = (content: string): "auto" | "ris" =>
  content.trim().startsWith("TY  -") ? "ris" : "auto";

export function BibtexImportForm({ notebookId, onDone, onBusyChange }: BibtexImportFormProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [pasteContent, setPasteContent] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [papers, setPapers] = useState<ParsedPaper[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [stats, setStats] = useState<ParseStats | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const baseId = useId();

  const parseBibliography = useParseBibliography();
  const bulkUpload = useBulkUpload();
  const existing = useGetExistingPapers(notebookId);
  useReportBusy(isParsing || isImporting, onBusyChange);

  // Each file choice or paste parse takes a new number; only the latest may write results, so a
  // slow earlier read or parse can't land on top of a newer one.
  const { t } = useI18n();
  const requestRef = useRef(0);

  const handleParse = useCallback(
    async (content: string, request = ++requestRef.current) => {
      if (!content.trim()) return;
      setIsParsing(true);
      setError(null);
      setPapers([]);
      setSelected(new Set());
      setStats(null);
      setWarnings([]);

      try {
        const result = await parseBibliography({ content, format: detectFormat(content) });
        if (request !== requestRef.current) return;
        setPapers(result.papers);
        setStats(result.stats);
        setWarnings(result.warnings || []);
        setSelected(new Set(result.papers.map((_paper: ParsedPaper, i: number) => i)));
      } catch (err) {
        if (request !== requestRef.current) return;
        setError(getUserFacingErrorMessage(err, t("sources.add.bibtex.parseFailed")));
      } finally {
        if (request === requestRef.current) setIsParsing(false);
      }
    },
    [parseBibliography, t]
  );

  const handleFile = useCallback(
    async (file: File) => {
      const request = ++requestRef.current;
      // Drop the previous file's results first: a failed read (or an empty file, which
      // handleParse skips) must not leave the old papers importable under the new file's error.
      setFileName(null);
      setPapers([]);
      setSelected(new Set());
      setStats(null);
      setWarnings([]);
      setError(null);
      try {
        const text = await file.text();
        if (request !== requestRef.current) return;
        setFileName(file.name);
        void handleParse(text, request);
      } catch (err) {
        if (request !== requestRef.current) return;
        setError(getUserFacingErrorMessage(err, t("sources.add.bibtex.readFailed")));
      }
    },
    [handleParse, t]
  );

  // `existing` is undefined while the dedupe query loads; importing then could add duplicates.
  const checking = existing === undefined;
  // Indices into `papers` of entries already in the notebook: shown, but never selectable.
  const duplicates = useMemo(() => {
    const indexed = papers.map((p, index) => ({ ...p, index }));
    return new Set(splitNewPapers(indexed, existing ?? undefined).duplicates.map((p) => p.index));
  }, [papers, existing]);
  const freshIndices = useMemo(
    () => papers.map((_, i) => i).filter((i) => !duplicates.has(i)),
    [papers, duplicates]
  );
  const chosenIndices = freshIndices.filter((i) => selected.has(i));

  const handleImport = useCallback(async () => {
    if (chosenIndices.length === 0 || checking) return;
    setIsImporting(true);
    setError(null);

    try {
      // Indices follow the parsed list, so papers import in their parsed order.
      const papersWithTitle = chosenIndices.map((i) => {
        const p = papers[i];
        return {
          title: p.title || t("sources.add.bibtex.untitled"),
          abstract: p.abstract || "",
          authors: p.authors || [],
          doi: p.doi,
          venue: p.venue,
          publicationYear: p.publicationYear,
          isOa: p.isOa ?? false,
          sourceType: p.sourceType || "bibtex",
        };
      });

      await bulkUpload({ notebookId, papers: papersWithTitle });
      onDone();
    } catch (err) {
      setError(getUserFacingErrorMessage(err, t("sources.add.bibtex.importFailed")));
    } finally {
      setIsImporting(false);
    }
  }, [chosenIndices, checking, papers, notebookId, bulkUpload, onDone, t]);

  const togglePaper = useCallback((index: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }, []);

  const allSelected = freshIndices.length > 0 && chosenIndices.length === freshIndices.length;
  const toggleAll = useCallback(() => {
    setSelected(allSelected ? new Set() : new Set(freshIndices));
  }, [allSelected, freshIndices]);

  const withoutDoiCount = papers.filter((p) => !p.doi).length;
  const busy = isParsing || isImporting;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-muted-foreground">{t("sources.add.bibtex.intro")}</p>
      <Tabs defaultValue="file">
        <TabsList>
          <TabsTrigger value="file" autoFocus>
            {t("sources.add.bibtex.tabUpload")}
          </TabsTrigger>
          <TabsTrigger value="paste">{t("sources.add.bibtex.tabPaste")}</TabsTrigger>
        </TabsList>
        <TabsContent value="file">
          <PaperFileDrop
            accept=".bib,.ris"
            hint={t("sources.add.bibtex.fileHint")}
            fileName={fileName}
            disabled={busy}
            onFile={(file) => void handleFile(file)}
          />
        </TabsContent>
        <TabsContent value="paste">
          <div className="flex flex-col gap-3">
            <Field>
              <FieldLabel htmlFor={`${baseId}-paste`}>
                {t("sources.add.bibtex.fieldLabel")}
              </FieldLabel>
              <Textarea
                id={`${baseId}-paste`}
                rows={8}
                value={pasteContent}
                onChange={(e) => setPasteContent(e.target.value)}
                placeholder={"@article{key,\n  title={...},\n  author={...}\n}"}
                disabled={busy}
              />
            </Field>
            <div className="flex justify-end">
              <Button
                type="button"
                variant="secondary"
                onClick={() => void handleParse(pasteContent)}
                disabled={!pasteContent.trim() || busy}
              >
                {isParsing && <Spinner aria-hidden />} {t("sources.add.bibtex.parseCta")}
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {isParsing && (
        <p
          role="status"
          className="flex items-center gap-2 font-sans text-sm text-muted-foreground"
        >
          <Spinner aria-hidden /> {t("sources.add.bibtex.parsing")}
        </p>
      )}

      {papers.length > 0 && checking && (
        <p
          role="status"
          className="flex items-center gap-2 font-sans text-sm text-muted-foreground"
        >
          <Spinner aria-hidden /> {t("sources.add.bibtex.checking")}
        </p>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {warnings.length > 0 && (
        <Alert variant="warning">
          <AlertCircle />
          <AlertTitle>{t("sources.add.bibtex.warningsTitle")}</AlertTitle>
          <AlertDescription>
            <ul className="list-disc pl-4">
              {warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {stats && (
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            {t("sources.add.bibtex.foundCount", { count: stats.total })}
          </Badge>
          <Badge variant="outline">
            {t("sources.add.bibtex.withDoiCount", { count: stats.withDoi })}
          </Badge>
          {stats.withoutDoi > 0 && (
            <Badge variant="outline">
              {t("sources.add.bibtex.missingDoiCount", { count: stats.withoutDoi })}
            </Badge>
          )}
          {stats.malformed > 0 && (
            <Badge variant="outline">
              {t("sources.add.bibtex.skippedCount", { count: stats.malformed })}
            </Badge>
          )}
          {duplicates.size > 0 && (
            <Badge variant="outline">
              {t("sources.add.bibtex.alreadyInNotebookCount", { count: duplicates.size })}
            </Badge>
          )}
        </div>
      )}

      {withoutDoiCount > 0 && (
        <Alert variant="warning">
          <AlertCircle />
          <AlertDescription>
            {withoutDoiCount === 1
              ? t("sources.add.bibtex.missingDoiOne")
              : t("sources.add.bibtex.missingDoiMany", { count: withoutDoiCount })}
          </AlertDescription>
        </Alert>
      )}

      {papers.length > 0 && !checking && freshIndices.length === 0 && (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Library />
            </EmptyMedia>
            <EmptyTitle>{t("sources.add.bibtex.nothingNewTitle")}</EmptyTitle>
            <EmptyDescription>{t("sources.add.bibtex.nothingNewDesc")}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      {papers.length > 0 && (checking || freshIndices.length > 0) && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between font-sans text-sm text-muted-foreground">
            <span>
              {t("sources.add.bibtex.selectedSummary", {
                selected: chosenIndices.length,
                total: freshIndices.length,
              })}
            </span>
            <Button type="button" variant="ghost" size="sm" onClick={toggleAll}>
              {allSelected ? t("sources.deselectAll") : t("sources.selectAll")}
            </Button>
          </div>
          <div className="max-h-64 overflow-y-auto">
            <ItemGroup variant="grouped">
              {papers.map((p, i) => {
                const title = p.title || t("sources.add.bibtex.untitled");
                const inNotebook = duplicates.has(i);
                return (
                  <div key={i} role="listitem">
                    <Item asChild size="sm">
                      <label
                        htmlFor={`${baseId}-${i}`}
                        className={inNotebook ? "cursor-default" : "cursor-pointer"}
                      >
                        <ItemMedia>
                          <Checkbox
                            id={`${baseId}-${i}`}
                            checked={inNotebook || selected.has(i)}
                            disabled={inNotebook}
                            onCheckedChange={() => togglePaper(i)}
                            aria-label={
                              inNotebook
                                ? t("sources.add.bibtex.alreadyInNotebookAria", { title })
                                : t("sources.add.bibtex.includeAria", { title })
                            }
                          />
                        </ItemMedia>
                        <ItemContent>
                          <ItemTitle>
                            <span className="line-clamp-2">{title}</span>
                          </ItemTitle>
                          <ItemDescription>
                            {[p.authors?.slice(0, 3).join(", "), p.publicationYear]
                              .filter(Boolean)
                              .join(" · ")}
                          </ItemDescription>
                          {(inNotebook || !p.doi) && (
                            <div className="flex flex-wrap gap-1">
                              {inNotebook && (
                                <Badge variant="outline">
                                  {t("sources.add.bibtex.inNotebookBadge")}
                                </Badge>
                              )}
                              {!p.doi && (
                                <Badge variant="outline">
                                  {t("sources.add.bibtex.noDoiBadge")}
                                </Badge>
                              )}
                            </div>
                          )}
                        </ItemContent>
                      </label>
                    </Item>
                  </div>
                );
              })}
            </ItemGroup>
          </div>
          <div className="flex justify-end">
            <Button
              type="button"
              onClick={() => void handleImport()}
              disabled={chosenIndices.length === 0 || isImporting || checking}
            >
              {isImporting ? (
                <>
                  <Spinner aria-hidden /> {t("sources.add.bibtex.importing")}
                </>
              ) : chosenIndices.length === 1 ? (
                t("sources.add.bibtex.importOne")
              ) : (
                t("sources.add.bibtex.importMany", { count: chosenIndices.length })
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
