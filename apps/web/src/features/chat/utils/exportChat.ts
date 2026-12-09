import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";
import { Message } from "@/shared/types/index";
import { downloadBlob } from "@/shared/utils/downloadFile";

/**
 * Convert chat messages to clean markdown format
 */
function messagesToMarkdown(messages: Message[], locale: UiLocale = "en"): string {
  if (messages.length === 0) return "";

  const userHeading = translate(locale, "chat.export.roleUser");
  const assistantHeading = translate(locale, "chat.export.roleAssistant");
  let markdown = "";

  for (const message of messages) {
    if (message.role === "user") {
      markdown += `## ${userHeading}\n\n${(message.content ?? "").trim()}\n\n`;
    } else if (message.role === "assistant") {
      markdown += `## ${assistantHeading}\n\n${(message.content ?? "").trim()}\n\n`;
      markdown += `---\n\n`;
    }
  }

  return markdown.trim();
}

/**
 * Export chat messages as a formatted Markdown file.
 *
 * @param messages - Array of chat messages to export
 * @param notebookTitle - Title of the notebook for the header
 * @param timestamp - Optional timestamp string (defaults to current date)
 * @param locale - UI locale for exported markdown headings and default date format
 */
export function exportAsMarkdown(
  messages: Message[],
  notebookTitle: string,
  timestamp?: string,
  locale: UiLocale = "en"
): void {
  if (messages.length === 0) {
    return;
  }

  const dateLocale = locale === "zh-CN" ? "zh-CN" : "en-US";
  const dateStr = timestamp || new Date().toLocaleString(dateLocale);
  const safeTitle = notebookTitle.replace(/[\\/:*?"<>|]/g, "_").trim() || "chat";
  const filename = `chat_${safeTitle}_${new Date().toISOString().split("T")[0]}.md`;

  // Build markdown content with header
  let markdown = `# ${translate(locale, "chat.export.title", { title: notebookTitle })}\n`;
  markdown += `**${translate(locale, "chat.export.dateLabel")}** ${dateStr}\n`;
  markdown += `**${translate(locale, "chat.export.notebookLabel")}** ${notebookTitle}\n`;
  markdown += `\n---\n\n`;

  // Add messages using the same clean formatting
  markdown += messagesToMarkdown(messages, locale);

  // Create and trigger download
  downloadBlob(new Blob([markdown], { type: "text/markdown;charset=utf-8" }), filename);
}
