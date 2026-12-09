/**
 * Why a source failed to process, in words the user can act on. Stored on the document
 * (`metadata.userMessage`) and shown in the source viewer; the raw error stays in logs.
 */

export type SourceMessageLocale = "en" | "zh-CN";

/** A processing failure whose cause the user can understand and act on. */
export class UserFacingSourceError extends Error {
  readonly userMessage: string;

  /** `message` is the internal detail (kept for logs and retry classification). */
  constructor(userMessage: string, message = userMessage, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "UserFacingSourceError";
    this.userMessage = userMessage;
  }
}

const BUSY_MESSAGE =
  "The service that reads this source was busy. Try again in a few minutes with Refresh, or re-add it.";
const BUSY_MESSAGE_ZH = "读取此资料的服务暂时繁忙。请几分钟后点击「刷新」重试，或重新添加。";

const GENERIC_MESSAGE = "Something went wrong while processing this source.";
const GENERIC_MESSAGE_ZH = "处理此资料时发生错误。";

const KNOWN_SOURCE_MESSAGE_PAIRS: ReadonlyArray<readonly [en: string, zh: string]> = [
  [BUSY_MESSAGE, BUSY_MESSAGE_ZH],
  [GENERIC_MESSAGE, GENERIC_MESSAGE_ZH],
  [
    "We couldn't read the PDF at this link. If it needs a sign-in or blocks downloads, download it and upload the file instead.",
    "无法读取此链接中的 PDF。如果该链接需要登录或禁止自动下载，请先下载到本地再上传文件。",
  ],
  [
    "This link points to a file, not a web page, and that file type can't be read from a link. Download it and upload the file instead.",
    "此链接指向的是文件而非网页，暂不支持通过链接直接读取该文件类型。请先下载到本地再上传。",
  ],
  [
    "We couldn't find any text or images to read in this file. If it's a photo, try a clearer or higher-resolution version.",
    "无法在此文件中识别到可读取的文字或图片内容。如果这是照片，请尝试上传更清晰或更高分辨率的版本。",
  ],
  [
    "The document parsing service ran out of credits. Top up the Firecrawl account and retry this source.",
    "文档解析服务额度已用尽，请联系管理员补充额度后重试此资料。",
  ],
];

const EN_TO_ZH = new Map(KNOWN_SOURCE_MESSAGE_PAIRS.map(([en, zh]) => [en, zh]));
const ZH_TO_EN = new Map(KNOWN_SOURCE_MESSAGE_PAIRS.map(([en, zh]) => [zh, en]));

// Dynamic OCR page-cap / quota messages (matched bidirectionally so existing stored DB notices
// also update cleanly when a user switches UI language).
const EN_OCR_MONTHLY_CAP =
  /^Only the first (\d+) pages of this file were read: that was what was left of your (\d+) pages this month\.( Upgrade to Pro for more\.)?$/;
const ZH_OCR_MONTHLY_CAP =
  /^仅读取了此文件的前 (\d+) 页：这是你本月 (\d+) 页额度中剩余的页数。(升级到 Pro 可获得更多页数额度。)?$/;

const EN_OCR_FILE_CAP_PRO =
  /^Only the first (\d+) pages of this file were read \(the limit per file\)\. Split longer files into chapters to add the rest\.$/;
const ZH_OCR_FILE_CAP_PRO =
  /^仅读取了此文件的前 (\d+) 页（单文件页数上限）。如需添加其余内容，可将较长文件按章节拆分后上传。$/;

const EN_OCR_FILE_CAP_FREE =
  /^Only the first (\d+) pages of this file were read \(the Free plan limit per file\)\. Split longer files into chapters, or upgrade to Pro to read up to (\d+) pages per file\.$/;
const ZH_OCR_FILE_CAP_FREE =
  /^仅读取了此文件的前 (\d+) 页（免费版单文件页数上限）。你可以将较长文件按章节拆分后上传，或升级到 Pro（单文件最高支持读取 (\d+) 页）。$/;

const EN_OCR_QUOTA_EXHAUSTED =
  /^You've used your (\d+) pages of PDF, slide, and image reading for this month\. It resets next month\.(?: Upgrade to Pro for (\d+) pages a month\.)?$/;
const ZH_OCR_QUOTA_EXHAUSTED =
  /^你本月 (\d+) 页的 PDF、幻灯片和图片识别额度已用完，将于下月重置。(?:升级到 Pro 可享每月 (\d+) 页额度。)?$/;

/**
 * Localizes any known backend-generated source failure reason or OCR page-cap notice into
 * `locale`. Works bidirectionally so messages stored before a language switch also render in
 * the active UI language. Unknown/custom strings are returned unchanged.
 */
export function localizeSourceFailureText(
  message: string,
  locale: SourceMessageLocale = "en"
): string {
  const trimmed = message.trim();
  if (!trimmed) return message;

  if (locale === "zh-CN") {
    const exact = EN_TO_ZH.get(trimmed);
    if (exact) return exact;

    const monthly = trimmed.match(EN_OCR_MONTHLY_CAP);
    if (monthly) {
      return `仅读取了此文件的前 ${monthly[1]} 页：这是你本月 ${monthly[2]} 页额度中剩余的页数。${monthly[3] ? "升级到 Pro 可获得更多页数额度。" : ""}`;
    }
    const proCap = trimmed.match(EN_OCR_FILE_CAP_PRO);
    if (proCap) {
      return `仅读取了此文件的前 ${proCap[1]} 页（单文件页数上限）。如需添加其余内容，可将较长文件按章节拆分后上传。`;
    }
    const freeCap = trimmed.match(EN_OCR_FILE_CAP_FREE);
    if (freeCap) {
      return `仅读取了此文件的前 ${freeCap[1]} 页（免费版单文件页数上限）。你可以将较长文件按章节拆分后上传，或升级到 Pro（单文件最高支持读取 ${freeCap[2]} 页）。`;
    }
    const exhausted = trimmed.match(EN_OCR_QUOTA_EXHAUSTED);
    if (exhausted) {
      return `你本月 ${exhausted[1]} 页的 PDF、幻灯片和图片识别额度已用完，将于下月重置。${exhausted[2] ? `升级到 Pro 可享每月 ${exhausted[2]} 页额度。` : ""}`;
    }
    return message;
  }

  const exactEn = ZH_TO_EN.get(trimmed);
  if (exactEn) return exactEn;

  const monthlyZh = trimmed.match(ZH_OCR_MONTHLY_CAP);
  if (monthlyZh) {
    return `Only the first ${monthlyZh[1]} pages of this file were read: that was what was left of your ${monthlyZh[2]} pages this month.${monthlyZh[3] ? " Upgrade to Pro for more." : ""}`;
  }
  const proCapZh = trimmed.match(ZH_OCR_FILE_CAP_PRO);
  if (proCapZh) {
    return `Only the first ${proCapZh[1]} pages of this file were read (the limit per file). Split longer files into chapters to add the rest.`;
  }
  const freeCapZh = trimmed.match(ZH_OCR_FILE_CAP_FREE);
  if (freeCapZh) {
    return `Only the first ${freeCapZh[1]} pages of this file were read (the Free plan limit per file). Split longer files into chapters, or upgrade to Pro to read up to ${freeCapZh[2]} pages per file.`;
  }
  const exhaustedZh = trimmed.match(ZH_OCR_QUOTA_EXHAUSTED);
  if (exhaustedZh) {
    return `You've used your ${exhaustedZh[1]} pages of PDF, slide, and image reading for this month. It resets next month.${exhaustedZh[2] ? ` Upgrade to Pro for ${exhaustedZh[2]} pages a month.` : ""}`;
  }

  return message;
}

/**
 * The message to show for a failed source, given the error and its job error type. A busy or
 * timed-out service wins over a specific message: retrying later is the right advice even when the
 * failure was wrapped (an OCR call rate-limited inside "couldn't read the PDF").
 */
export function sourceFailureMessage(
  error: unknown,
  errorType: string,
  locale: SourceMessageLocale = "en"
): string {
  if (errorType === "rate_limit" || errorType === "llm_timeout") {
    return locale === "zh-CN" ? BUSY_MESSAGE_ZH : BUSY_MESSAGE;
  }
  if (error instanceof UserFacingSourceError) {
    return localizeSourceFailureText(error.userMessage, locale);
  }
  return locale === "zh-CN" ? GENERIC_MESSAGE_ZH : GENERIC_MESSAGE;
}
