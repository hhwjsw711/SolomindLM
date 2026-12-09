import {
  Bookmark,
  Eye,
  EyeOff,
  Flag,
  Library,
  MessageSquareQuote,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import type React from "react";
import { useLayoutEffect, useRef, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/shared/components/ui/input-group";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemTitle,
} from "@/shared/components/ui/item";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Spinner } from "@/shared/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { useToast } from "@/shared/contexts/useToast";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { useI18n } from "@/shared/i18n/useI18n";
import { getUserFacingErrorMessage } from "@/shared/utils/errorParser";
import {
  type PromptSortBy,
  type PublicPrompt,
  type StudioTool,
  useDeletePrompt,
  useMyPrompts,
  usePublicPrompts,
  usePublishPrompt,
  useRatePrompt,
  useReportPrompt,
  useSavePublicPrompt,
  useUnpublishPrompt,
} from "../services/promptsApi";
import { useStudioDialogTheme } from "./customize/dialogContext";

interface DiscoverStudioPromptsModalProps {
  studioTool: StudioTool;
  /** Fills the Customize dialog's prompt field; the library then closes. */
  onApplyPrompt: (promptText: string) => void;
  /** The button that opens the library. Radix returns focus to it on close. */
  trigger: React.ReactElement;
  /**
   * Asked for after a prompt is applied, once the library has closed: the element that should take
   * focus instead of the trigger (the prompt box the apply just filled). Null keeps the default.
   */
  focusAfterApply?: () => HTMLElement | null;
}

const SORT_OPTIONS: { value: PromptSortBy; labelKey: TranslationKey }[] = [
  { value: "saves", labelKey: "studio.prompts.sort.saves" },
  { value: "rating", labelKey: "studio.prompts.sort.rating" },
  { value: "newest", labelKey: "studio.prompts.sort.newest" },
];

const TOOL_LABEL_KEYS: Record<StudioTool, TranslationKey> = {
  report: "studio.prompts.tool.report",
  spreadsheet: "studio.prompts.tool.spreadsheet",
  infographic: "studio.prompts.tool.infographic",
  flashcards: "studio.prompts.tool.flashcards",
  quiz: "studio.prompts.tool.quiz",
  audio: "studio.prompts.tool.audio",
  writtenQuestions: "studio.prompts.tool.writtenQuestions",
  mindmap: "studio.prompts.tool.mindmap",
};

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max).trimEnd()}...`;
}

function formatCount(n: number | undefined): string {
  if (n === undefined || n === null) return "0";
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export function DiscoverStudioPromptsModal({
  studioTool,
  onApplyPrompt,
  trigger,
  focusAfterApply,
}: DiscoverStudioPromptsModalProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const theme = useStudioDialogTheme();
  const appliedRef = useRef(false);
  const apply = (promptText: string) => {
    appliedRef.current = true;
    onApplyPrompt(promptText);
    setOpen(false);
  };
  // Radix focuses the trigger on close, which would override a box the apply wants focused. Only
  // after an apply: Escape and Close still return focus to the trigger.
  const handleCloseAutoFocus = (event: Event) => {
    const applied = appliedRef.current;
    appliedRef.current = false;
    const target = applied ? focusAfterApply?.() : null;
    if (target) {
      event.preventDefault();
      target.focus();
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        size="wide"
        padding="none"
        theme={theme}
        onCloseAutoFocus={handleCloseAutoFocus}
      >
        <div className="flex flex-col gap-1 px-6 pt-6 pr-12">
          <p className="font-sans text-xs text-muted-foreground">
            {t(TOOL_LABEL_KEYS[studioTool])}
          </p>
          <DialogTitle>{t("studio.prompts.libraryTitle")}</DialogTitle>
          <DialogDescription>{t("studio.prompts.libraryDesc")}</DialogDescription>
        </div>
        <PromptLibrary studioTool={studioTool} onApply={apply} />
      </DialogContent>
    </Dialog>
  );
}

// Inside DialogContent: the tab, search and sort start fresh on each open.
function PromptLibrary({
  studioTool,
  onApply,
}: {
  studioTool: StudioTool;
  onApply: (promptText: string) => void;
}) {
  const { t } = useI18n();
  const [tab, setTab] = useState<"public" | "my">("public");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<PromptSortBy>("saves");
  const myTabRef = useRef<HTMLButtonElement>(null);

  return (
    <Tabs
      value={tab}
      onValueChange={(value) => setTab(value === "my" ? "my" : "public")}
      className="mt-4 min-h-0 flex-1"
    >
      <TabsList variant="line" className="mx-6">
        <TabsTrigger value="public" data-testid="discover-prompts-tab-public">
          <Library />
          {t("studio.prompts.tabPublic")}
        </TabsTrigger>
        <TabsTrigger value="my" data-testid="discover-prompts-tab-my" ref={myTabRef}>
          <Bookmark />
          {t("studio.prompts.tabMy")}
        </TabsTrigger>
      </TabsList>
      <TabsContent value="public" className="flex min-h-0 flex-col">
        <div className="flex items-center gap-3 px-6 pt-1 pb-3">
          <InputGroup className="flex-1">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("studio.prompts.searchPlaceholder")}
              aria-label={t("studio.prompts.searchAria")}
            />
          </InputGroup>
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as PromptSortBy)}>
            <SelectTrigger aria-label={t("studio.prompts.sortAria")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" align="end">
              <SelectGroup>
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {t(option.labelKey)}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6">
          <PublicPromptsList
            studioTool={studioTool}
            sortBy={sortBy}
            searchQuery={searchQuery}
            onApply={onApply}
          />
        </div>
      </TabsContent>
      <TabsContent value="my" className="min-h-0 overflow-y-auto">
        <div className="px-6 pt-1 pb-6">
          <MyPromptsList studioTool={studioTool} onApply={onApply} tabRef={myTabRef} />
        </div>
      </TabsContent>
    </Tabs>
  );
}

/** Runs a prompt mutation and reports the outcome as a toast. */
function usePromptAction() {
  const { success, error: showError } = useToast();
  return async (action: () => Promise<unknown>, done: string, failed: string) => {
    try {
      await action();
      success(done);
    } catch (err) {
      showError(getUserFacingErrorMessage(err, failed));
    }
  };
}

function LoadingPrompts({ label }: { label: string }) {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 py-16 font-sans text-sm text-muted-foreground"
    >
      <Spinner />
      {label}
    </div>
  );
}

function PromptPreview({ text }: { text: string }) {
  return (
    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
      {truncate(text, 120)}
    </p>
  );
}

function PublicPromptsList({
  studioTool,
  sortBy,
  searchQuery,
  onApply,
}: {
  studioTool: StudioTool;
  sortBy: PromptSortBy;
  searchQuery: string;
  onApply: (promptText: string) => void;
}) {
  const { t } = useI18n();
  const trimmedQuery = searchQuery.trim() || undefined;
  const result = usePublicPrompts(studioTool, sortBy, trimmedQuery);
  const savePrompt = useSavePublicPrompt();
  const ratePrompt = useRatePrompt();
  const reportPrompt = useReportPrompt();
  const run = usePromptAction();

  if (result === undefined) return <LoadingPrompts label={t("studio.prompts.loadingPublic")} />;
  const prompts = (result.page as PublicPrompt[] | undefined) ?? [];
  if (prompts.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MessageSquareQuote />
          </EmptyMedia>
          <EmptyTitle>
            {trimmedQuery ? t("studio.prompts.emptySearch") : t("studio.prompts.emptyPublic")}
          </EmptyTitle>
        </EmptyHeader>
      </Empty>
    );
  }
  return (
    <ul className="flex flex-col gap-3">
      {prompts.map((prompt) => (
        <li key={prompt._id}>
          <PublicPromptCard
            prompt={prompt}
            onUse={() => onApply(prompt.promptText)}
            onSave={() =>
              void run(
                () => savePrompt(prompt._id),
                t("studio.prompts.savedToast"),
                t("studio.prompts.saveFailed")
              )
            }
            onRate={(rating) =>
              void run(
                () => ratePrompt(prompt._id, rating),
                t("studio.prompts.ratedToast"),
                t("studio.prompts.rateFailed")
              )
            }
            onReport={() =>
              void run(
                () => reportPrompt(prompt._id),
                t("studio.prompts.reportedToast"),
                t("studio.prompts.reportFailed")
              )
            }
          />
        </li>
      ))}
    </ul>
  );
}

function PublicPromptCard({
  prompt,
  onUse,
  onSave,
  onRate,
  onReport,
}: {
  prompt: PublicPrompt;
  onUse: () => void;
  onSave: () => void;
  onRate: (rating: number) => void;
  onReport: () => void;
}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<"actions" | "rating" | "reporting">("actions");
  const done = () => setMode("actions");
  const rateTrigger = useRef<HTMLButtonElement>(null);
  const reportTrigger = useRef<HTMLButtonElement>(null);
  const modeControls = useRef<HTMLDivElement>(null);
  const previousMode = useRef(mode);
  // Switching modes unmounts the focused button: move focus to the new row's first control, and
  // back to the Rate or Report button that opened it.
  useLayoutEffect(() => {
    const previous = previousMode.current;
    previousMode.current = mode;
    if (previous === mode) return;
    if (mode === "actions") {
      (previous === "rating" ? rateTrigger : reportTrigger).current?.focus();
    } else {
      modeControls.current?.querySelector("button")?.focus();
    }
  }, [mode]);

  let footer: React.ReactNode;
  if (mode === "rating") {
    footer = (
      <div ref={modeControls} className="flex flex-wrap items-center gap-1">
        <span className="mr-1 font-sans text-xs text-muted-foreground">
          {t("studio.prompts.rateLabel")}
        </span>
        {[1, 2, 3, 4, 5].map((rating) => (
          <Button
            key={rating}
            variant="ghost"
            size="icon-sm"
            aria-label={t("studio.prompts.rateOutOf5Aria", { rating })}
            onClick={() => {
              onRate(rating);
              done();
            }}
          >
            <Star />
          </Button>
        ))}
        <Button variant="ghost" size="xs" onClick={done}>
          {t("common.cancel")}
        </Button>
      </div>
    );
  } else if (mode === "reporting") {
    footer = (
      <div ref={modeControls} className="flex flex-wrap items-center gap-2">
        <span className="font-sans text-xs text-muted-foreground">
          {t("studio.prompts.reportConfirm")}
        </span>
        <Button
          variant="ghost-destructive"
          size="xs"
          onClick={() => {
            onReport();
            done();
          }}
        >
          {t("common.confirm")}
        </Button>
        <Button variant="ghost" size="xs" onClick={done}>
          {t("common.cancel")}
        </Button>
      </div>
    );
  } else {
    footer = (
      <>
        <div className="flex items-center gap-3 font-sans text-xs tabular-nums text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Bookmark aria-hidden className="size-3" />
            {formatCount(prompt.saveCount)}
            <span className="sr-only">{t("studio.prompts.savesSr")}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Star aria-hidden className="size-3" />
            {prompt.ratingAverage?.toFixed(1) ?? "—"}
            <span className="sr-only">{t("studio.prompts.avgRatingSr")}</span>
          </span>
        </div>
        <ItemActions>
          <Button variant="secondary" size="xs" onClick={onUse}>
            {t("studio.prompts.use")}
          </Button>
          <Button variant="ghost" size="xs" onClick={onSave}>
            <Bookmark data-icon="inline-start" />
            {t("studio.prompts.save")}
          </Button>
          <Button
            ref={rateTrigger}
            variant="ghost"
            size="icon-sm"
            aria-label={t("studio.prompts.rateAria")}
            onClick={() => setMode("rating")}
          >
            <Star />
          </Button>
          <Button
            ref={reportTrigger}
            variant="ghost"
            size="icon-sm"
            aria-label={t("studio.prompts.reportAria")}
            onClick={() => setMode("reporting")}
          >
            <Flag />
          </Button>
        </ItemActions>
      </>
    );
  }

  return (
    <Item variant="outline">
      <ItemContent>
        <ItemTitle>
          <span className="line-clamp-1">{prompt.title}</span>
        </ItemTitle>
        {prompt.description && <ItemDescription>{prompt.description}</ItemDescription>}
        <PromptPreview text={prompt.promptText} />
      </ItemContent>
      <ItemFooter>{footer}</ItemFooter>
    </Item>
  );
}

function MyPromptsList({
  studioTool,
  onApply,
  tabRef,
}: {
  studioTool: StudioTool;
  onApply: (promptText: string) => void;
  /** The My Prompts tab: where focus lands after deleting the last prompt. */
  tabRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const { t } = useI18n();
  const result = useMyPrompts(studioTool);
  const publishPrompt = usePublishPrompt();
  const unpublishPrompt = useUnpublishPrompt();
  const deletePrompt = useDeletePrompt();
  const run = usePromptAction();
  // One confirmation for the whole list. `pendingDelete` outlives `confirmOpen` so the title stays
  // put while the dialog animates out.
  const [pendingDelete, setPendingDelete] = useState<PublicPrompt | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const deleteButtons = useRef(new Map<string, HTMLButtonElement>());
  // Where focus goes when the confirmation closes: the row's delete button on Cancel; after a
  // delete (whose row is about to go), the next row's delete button, or the tab.
  const returnFocusTo = useRef<HTMLElement | null>(null);

  if (result === undefined) return <LoadingPrompts label={t("studio.prompts.loadingMy")} />;
  const prompts = (result.page as PublicPrompt[] | undefined) ?? [];
  if (prompts.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Bookmark />
          </EmptyMedia>
          <EmptyTitle>{t("studio.prompts.emptyMyTitle")}</EmptyTitle>
          <EmptyDescription>{t("studio.prompts.emptyMyDesc")}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }
  return (
    <>
      <ul className="flex flex-col gap-3">
        {prompts.map((prompt) => (
          <li key={prompt._id}>
            <Item variant="outline">
              <ItemContent>
                <ItemTitle>
                  <span className="line-clamp-1">{prompt.title}</span>
                  {prompt.visibility === "public" && (
                    <Badge variant="secondary">{t("studio.prompts.badgePublic")}</Badge>
                  )}
                  {prompt.sourcePromptId && (
                    <Badge variant="outline">{t("studio.prompts.badgeSavedCopy")}</Badge>
                  )}
                </ItemTitle>
                <PromptPreview text={prompt.promptText} />
              </ItemContent>
              <ItemFooter>
                <ItemActions>
                  <Button variant="secondary" size="xs" onClick={() => onApply(prompt.promptText)}>
                    {t("studio.prompts.use")}
                  </Button>
                  {prompt.visibility === "private" ? (
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() =>
                        void run(
                          () => publishPrompt(prompt._id),
                          t("studio.prompts.publishedToast"),
                          t("studio.prompts.publishFailed")
                        )
                      }
                    >
                      <Eye data-icon="inline-start" />
                      {t("studio.prompts.publish")}
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() =>
                        void run(
                          () => unpublishPrompt(prompt._id),
                          t("studio.prompts.unpublishedToast"),
                          t("studio.prompts.unpublishFailed")
                        )
                      }
                    >
                      <EyeOff data-icon="inline-start" />
                      {t("studio.prompts.unpublish")}
                    </Button>
                  )}
                </ItemActions>
                <Button
                  ref={(el) => {
                    if (el) deleteButtons.current.set(prompt._id, el);
                    else deleteButtons.current.delete(prompt._id);
                  }}
                  variant="ghost-destructive"
                  size="icon-sm"
                  aria-label={t("studio.prompts.deleteAria")}
                  onClick={(e) => {
                    returnFocusTo.current = e.currentTarget;
                    setPendingDelete(prompt);
                    setConfirmOpen(true);
                  }}
                >
                  <Trash2 />
                </Button>
              </ItemFooter>
            </Item>
          </li>
        ))}
      </ul>
      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        {/* No `theme`: the only light context is the auth-page preview, which hides the library. */}
        <AlertDialogContent
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            returnFocusTo.current?.focus();
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>{t("studio.prompts.deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("studio.prompts.deleteDesc", { title: pendingDelete?.title ?? "" })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (!pendingDelete) return;
                const index = prompts.findIndex((p) => p._id === pendingDelete._id);
                const neighbour = prompts[index + 1] ?? prompts[index - 1];
                returnFocusTo.current =
                  (neighbour && deleteButtons.current.get(neighbour._id)) ?? tabRef.current;
                const id = pendingDelete._id;
                void run(
                  () => deletePrompt(id),
                  t("studio.prompts.deletedToast"),
                  t("studio.prompts.deleteFailed")
                );
              }}
            >
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
