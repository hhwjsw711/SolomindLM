import { escapeHtml } from "./seoHtml";

/**
 * Pure zero-dependency static HTML mirror of the homepage above-the-fold layout
 * (LandingNav + HeroSection + SourceStrip).
 *
 * Kept free of React / react-router-dom / JSX imports so `scripts/prerender-seo.ts` runs
 * identically across all Bun and Node runtimes (including Vercel build containers where
 * tsconfig `paths` stubs like `react-router-dom.d.ts` can trip older Bun versions).
 */

const CHECK_ICON =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="size-3.5 text-success"><path d="M20 6 9 17l-5-5"/></svg>';
const SMALL_CHECK_ICON =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="size-2.5"><path d="M20 6 9 17l-5-5"/></svg>';
const DOT_ICON =
  '<span aria-hidden="true" class="size-2 rounded-full bg-current opacity-65"></span>';

const NAV_ITEMS = [
  { label: "Features", target: "features" },
  { label: "Use cases", target: "use-cases" },
  { label: "Pricing", target: "pricing" },
  { label: "FAQ", target: "faq" },
] as const;

const SOURCES = [
  {
    title: "Lecture 12 – Beta blockers.pdf",
    meta: "PDF · 38 slides",
    tone: "bg-destructive-muted text-destructive",
  },
  {
    title: "Pharmacology textbook, ch. 10",
    meta: "PDF · 18 pages",
    tone: "bg-info-muted text-info",
  },
  {
    title: "Dr. Patel – Autonomic pharm",
    meta: "YouTube · 52 min",
    tone: "bg-destructive-muted text-destructive",
  },
  {
    title: "NICE asthma guideline",
    meta: "Web page",
    tone: "bg-success-muted text-success",
  },
  {
    title: "Tutorial recording",
    meta: "Audio · 41 min",
    tone: "bg-warning-muted text-warning-muted-foreground",
  },
] as const;

const STUDIO_TOOLS = [
  { label: "Audio overview", tone: "bg-studio-audio/12 text-studio-audio" },
  { label: "Mind map", tone: "bg-studio-mindmap/12 text-studio-mindmap" },
  { label: "Report", tone: "bg-studio-report/12 text-studio-report" },
  { label: "Flashcards", tone: "bg-studio-flashcard/12 text-studio-flashcard" },
  { label: "Quiz", tone: "bg-studio-quiz/12 text-studio-quiz" },
  { label: "Infographic", tone: "bg-studio-infographic/12 text-studio-infographic" },
  { label: "Written questions", tone: "bg-studio-written/12 text-studio-written" },
  { label: "Spreadsheets", tone: "bg-studio-spreadsheet/12 text-studio-spreadsheet" },
] as const;

const SAVED_ITEMS = [
  {
    title: "Beta blockers",
    meta: "24 flashcards · due today",
    tone: "bg-studio-flashcard/12 text-studio-flashcard",
    selected: false,
  },
  {
    title: "Week 6 written questions",
    meta: "5 questions · 2 answered",
    tone: "bg-studio-written/12 text-studio-written",
    selected: true,
  },
  {
    title: "Week 6 audio recap",
    meta: "8 min",
    tone: "bg-studio-audio/12 text-studio-audio",
    selected: false,
  },
] as const;

const SOURCE_LABELS = [
  "PDFs",
  "Slides & docs",
  "YouTube",
  "Web pages",
  "Audio",
  "Scans",
  "Research papers",
  "Google Drive",
] as const;

function renderRowTile(
  title: string,
  meta: string,
  tone: string,
  selected = false,
  checked = false
): string {
  const ring = selected ? "shadow-md ring-primary/45" : "shadow-xs ring-hairline";
  const trailing = checked
    ? `<span class="grid size-3.5 place-items-center rounded-sm bg-primary text-primary-foreground">${SMALL_CHECK_ICON}</span>`
    : "";
  return `<div class="flex items-center gap-2 rounded-xl bg-card p-2 ring-1 ${ring}">
    <span class="grid shrink-0 place-items-center size-6 rounded-md ${tone}">${DOT_ICON}</span>
    <span class="min-w-0 flex-1 font-sans text-xs">
      <span class="block truncate font-semibold">${escapeHtml(title)}</span>
      <span class="block truncate text-muted-foreground">${escapeHtml(meta)}</span>
    </span>
    ${trailing}
  </div>`;
}

function renderCitationTooltip(className: string, arrowClassName: string): string {
  return `<div class="rounded-2xl bg-card ring-1 ring-hairline shadow-xl w-60 p-3 font-sans ${className}">
    <span class="absolute -top-1.5 left-2.5 size-3 rotate-45 border-t border-l border-border/50 bg-card ${arrowClassName}"></span>
    <div class="flex items-center gap-2 text-xs">
      <span class="grid shrink-0 place-items-center size-5 rounded-md bg-destructive-muted text-destructive">${DOT_ICON}</span>
      <span class="min-w-0">
        <span class="block truncate font-semibold">Lecture 12 – Beta blockers.pdf</span>
        <span class="block text-muted-foreground">Slide 14</span>
      </span>
      <span class="inline-grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 align-middle font-sans text-xs leading-none font-bold bg-primary text-primary-foreground ring-4 ring-primary/15 ml-auto">1</span>
    </div>
    <blockquote class="mt-2 font-serif text-xs leading-relaxed text-foreground/80">
      &ldquo;Non-selective agents antagonise &beta;<sub>2</sub> receptors in bronchial smooth muscle and <mark class="rounded-sm bg-warning/45 px-0.5 text-foreground">may precipitate bronchospasm in patients with asthma</mark>.&rdquo;
    </blockquote>
    <p class="mt-2 flex items-center gap-1 border-t border-border/50 pt-2 text-xs font-semibold text-primary">Open in source &nearr;</p>
  </div>`;
}

function renderChatColumn(className = ""): string {
  return `<div class="chat-panel-graph-grid flex flex-col p-4 ${className}">
    <p class="mb-3 flex items-center gap-1.5 font-sans text-xs font-bold tracking-wider uppercase">Chat</p>
    <p class="ml-auto w-4/5 rounded-2xl rounded-br-sm bg-card px-3.5 py-2.5 font-serif text-sm shadow-xs ring-1 ring-hairline">
      Why are beta blockers avoided in patients with asthma?
    </p>
    <div class="mt-4 space-y-2 font-serif text-sm leading-relaxed">
      <div>
        Non-selective beta blockers such as propranolol also block &beta;<sub>2</sub> receptors in the airways, which relax bronchial smooth muscle. Blocking them <strong>can trigger bronchospasm</strong>
        <span class="relative">
          <span class="inline-grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 align-middle font-sans text-xs leading-none font-bold bg-primary text-primary-foreground ring-4 ring-primary/15">1</span>
          ${renderCitationTooltip("absolute top-full -right-3 z-10 mt-2.5 max-md:hidden", "left-auto right-4")}
        </span>.
      </div>
      ${renderCitationTooltip("mt-3 w-full md:hidden", "hidden")}
      <p>
        Cardioselective agents like bisoprolol act mainly on &beta;<sub>1</sub> receptors in the heart, so they carry less risk, but guidelines still advise caution
        <span class="inline-grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 align-middle font-sans text-xs leading-none font-bold bg-muted text-primary">2</span>
        <span class="inline-grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 align-middle font-sans text-xs leading-none font-bold bg-muted text-primary">3</span>.
      </p>
    </div>
    <div class="mt-4 rounded-2xl bg-card p-3 shadow-lg ring-1 ring-hairline md:mt-auto">
      <p class="font-serif text-sm text-muted-foreground">Ask about your sources&hellip;</p>
      <div class="mt-3 flex items-center justify-between">
        <span class="inline-flex items-center gap-1 rounded-lg bg-card px-2 py-1 font-sans text-xs font-semibold shadow-xs ring-1 ring-hairline">Chat</span>
        <span class="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground font-sans text-xs font-bold">&uarr;</span>
      </div>
    </div>
  </div>`;
}

function renderWrittenQuestionCallout(className: string): string {
  return `<div class="rounded-2xl bg-card ring-1 ring-hairline shadow-xl p-4 ${className}">
    <div class="flex items-center justify-between">
      <p class="font-sans text-xs font-semibold tracking-wider text-muted-foreground uppercase">Written question &middot; 2 of 5</p>
      <span class="rounded-full bg-success-muted px-2 py-0.5 font-sans text-xs font-bold text-success-muted-foreground">4 / 5</span>
    </div>
    <p class="mt-2.5 font-display text-sm leading-snug font-bold">
      Explain why a non-selective beta blocker can be dangerous for a patient with asthma.
    </p>
    <div class="mt-3 rounded-xl bg-muted/50 p-2.5 ring-1 ring-hairline ring-inset">
      <p class="font-sans text-xs font-semibold tracking-wider text-muted-foreground uppercase">Your answer</p>
      <p class="mt-1 font-serif text-xs leading-relaxed">
        It blocks &beta;<sub>2</sub> receptors in the lungs, so the airways can&rsquo;t relax and the patient may go into bronchospasm.
      </p>
    </div>
    <div class="mt-2.5 rounded-xl bg-success-muted p-2.5 text-success-muted-foreground ring-1 ring-success-border ring-inset">
      <p class="font-sans text-xs font-semibold tracking-wider uppercase">Feedback</p>
      <p class="mt-1 font-serif text-xs leading-relaxed">
        Right mechanism. For full marks, name a safer cardioselective option, such as bisoprolol.
      </p>
      <p class="mt-1.5 font-sans text-xs font-semibold">Lecture 12, slide 15</p>
    </div>
  </div>`;
}

function renderNotebookPreviewHtml(): string {
  const sourcesHtml = SOURCES.map((s) => renderRowTile(s.title, s.meta, s.tone, false, true)).join(
    "\n"
  );
  const toolsHtml = STUDIO_TOOLS.map(
    (
      t
    ) => `<div class="rounded-xl bg-card p-2 font-sans text-xs font-medium shadow-xs ring-1 ring-hairline">
      <span class="grid shrink-0 place-items-center mb-1.5 size-5 rounded-md ${t.tone}">${DOT_ICON}</span>
      ${escapeHtml(t.label)}
    </div>`
  ).join("\n");
  const savedHtml = SAVED_ITEMS.map((s) => renderRowTile(s.title, s.meta, s.tone, s.selected)).join(
    "\n"
  );

  return `<div aria-hidden="true" inert class="relative mx-auto w-full max-w-180 lg:mx-0">
    <div class="flex flex-col items-center gap-4 md:hidden">
      <div class="w-full overflow-hidden rounded-2xl bg-background shadow-2xl ring-1 ring-hairline">
        ${renderChatColumn()}
      </div>
      ${renderWrittenQuestionCallout("w-11/12")}
    </div>
    <div class="relative hidden h-115 md:mb-24 md:block lg:mb-24 lg:h-90 xl:mb-20 xl:h-118">
      <div class="absolute top-0 left-0 h-160 w-240 origin-top-left scale-72 lg:scale-56 xl:scale-74">
        <div class="flex h-full flex-col overflow-hidden rounded-2xl bg-background shadow-2xl ring-1 ring-hairline">
          <div class="flex h-11 shrink-0 items-center justify-between border-b border-border/50 px-4">
            <div class="flex items-center gap-2.5 font-display text-sm font-bold">
              <img src="/logo.png" alt="" class="size-5 object-contain" />
              <span class="h-4 w-px bg-border"></span>
              Pharmacology &middot; Week 6
            </div>
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center gap-1 rounded-lg bg-card px-2 py-1 font-sans text-xs font-semibold shadow-xs ring-1 ring-hairline">Share</span>
              <span class="size-6 rounded-full bg-accent"></span>
            </div>
          </div>
          <div class="grid min-h-0 flex-1 grid-cols-12">
            <div class="col-span-3 flex flex-col gap-2 p-3">
              <p class="mb-3 flex items-center gap-1.5 font-sans text-xs font-bold tracking-wider uppercase">
                Sources
                <span class="rounded-full bg-muted px-1.5 tracking-normal text-muted-foreground">5</span>
              </p>
              <div class="mb-1 flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2 font-sans text-xs font-semibold text-primary-foreground">+ Add source</div>
              ${sourcesHtml}
            </div>
            ${renderChatColumn("col-span-6 border-x border-border/50")}
            <div class="col-span-3 flex flex-col p-3">
              <p class="mb-3 flex items-center gap-1.5 font-sans text-xs font-bold tracking-wider uppercase">Studio</p>
              <div class="grid grid-cols-2 gap-1.5">${toolsHtml}</div>
              <p class="mb-3 flex items-center gap-1.5 font-sans text-xs font-bold tracking-wider uppercase"><span class="mt-4">Saved</span></p>
              <div class="flex flex-col gap-1.5">${savedHtml}</div>
            </div>
          </div>
        </div>
      </div>
      ${renderWrittenQuestionCallout("absolute top-80 -left-6 w-80 origin-top-left scale-90 lg:top-60 lg:-left-3 lg:scale-80 xl:top-78 xl:-left-10 xl:scale-90")}
    </div>
  </div>`;
}

/** Pure static HTML for the homepage top nav, hero section, and source strip. */
export function buildHomeAboveTheFoldHtml(): { navHtml: string; heroAndSourcesHtml: string } {
  const navLinks = NAV_ITEMS.map(
    (item) =>
      `<a href="/#${item.target}" class="inline-flex h-9 shrink-0 items-center justify-center rounded-lg px-4 font-sans text-xs font-semibold tracking-wide hover:bg-accent hover:text-accent-foreground">${escapeHtml(item.label)}</a>`
  ).join("\n");

  const navHtml = `<header data-scrolled="false" class="fixed inset-x-0 top-0 z-50 border-b border-transparent font-sans">
    <div class="mx-auto flex h-18 max-w-300 items-center justify-between gap-4 px-6">
      <a href="/" class="flex items-center gap-2.5 font-display text-lg font-bold">
        <img src="/logo.png" alt="" class="size-8 object-contain" />
        <span class="max-sm:sr-only">Better Memory</span>
      </a>
      <nav aria-label="Main" class="hidden items-center gap-1 md:flex">
        ${navLinks}
      </nav>
      <div class="flex items-center gap-2">
        <a href="/sign-in" rel="nofollow" class="hidden h-11 items-center justify-center rounded-lg px-6 font-sans text-sm font-semibold tracking-wide hover:bg-accent hover:text-accent-foreground md:inline-flex">Log in</a>
        <a href="/home" rel="nofollow" class="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 font-sans text-sm font-semibold tracking-wide text-primary-foreground shadow-md shadow-primary/25">Get started</a>
      </div>
    </div>
  </header>`;

  const sourceItems = SOURCE_LABELS.map(
    (label) =>
      `<li class="flex flex-col items-center gap-1.5 text-center font-sans text-xs font-medium text-foreground/75 lg:flex-row lg:gap-2 lg:text-sm">${escapeHtml(label)}</li>`
  ).join("\n");

  const heroAndSourcesHtml = `<section class="relative overflow-hidden px-6 pt-32 pb-20 lg:pt-36 lg:pb-28">
    <div aria-hidden="true" class="landing-paper pointer-events-none absolute inset-0"></div>
    <div class="relative mx-auto grid max-w-300 grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-5 lg:pt-8">
        <h1 class="font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl xl:text-hero">
          AI that makes you think,
          <span class="lg:block"><em class="font-normal text-primary">not thinks for you.</em></span>
        </h1>
        <p class="mt-6 max-w-md font-serif text-lg leading-relaxed text-foreground/75">
          Better Memory won&rsquo;t write your essay. It reads your sources with you, answers with citations, and quizzes you until it sticks &mdash; so what you know at the exam is actually yours.
        </p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="/home" rel="nofollow" class="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-primary px-8 font-sans text-base font-semibold tracking-wide text-primary-foreground shadow-md shadow-primary/25">Start free</a>
          <a href="/#features" class="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-surface-raised px-8 font-sans text-base font-semibold tracking-wide shadow-xs ring-1 ring-hairline">How it works</a>
        </div>
        <ul class="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-sans text-xs text-muted-foreground">
          <li class="flex items-center gap-1.5">${CHECK_ICON}Free plan, no card</li>
          <li class="flex items-center gap-1.5">${CHECK_ICON}Works with any course</li>
        </ul>
      </div>
      <div class="lg:col-span-7">
        ${renderNotebookPreviewHtml()}
      </div>
    </div>
  </section>
  <section aria-label="Sources you can add" class="px-6 py-8">
    <div class="mx-auto flex max-w-280 flex-col gap-5 border-y border-border/50 py-6 lg:flex-row lg:items-center lg:gap-9">
      <p class="font-serif text-base text-muted-foreground italic lg:shrink-0">Bring what you already have</p>
      <ul class="grid flex-1 grid-cols-4 gap-x-3 gap-y-4 lg:flex lg:justify-between">
        ${sourceItems}
      </ul>
    </div>
  </section>`;

  return { navHtml, heroAndSourcesHtml };
}
