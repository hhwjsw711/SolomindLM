import { Brain, Check, FileText, ListOrdered, PenLine, Search, Sparkles } from "lucide-react";
import React from "react";
import { Spinner } from "@/shared/components/ui/spinner";
import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";

export function getStatusIcon(status?: string): React.ReactNode {
  switch (status) {
    case "searching":
      return <Search className="w-3.5 h-3.5" />;
    case "reading":
      return <FileText className="w-3.5 h-3.5" />;
    case "planning":
      return <Brain className="w-3.5 h-3.5" />;
    case "thinking":
      return <Brain className="w-3.5 h-3.5" />;
    case "generating":
      return <Spinner className="size-3.5" />;
    case "writing":
      return <PenLine className="w-3.5 h-3.5 text-foreground/70" />;
    case "retrieving":
      return <Search className="w-3.5 h-3.5" />;
    case "embedding":
      return <Sparkles className="w-3.5 h-3.5" />;
    case "ranking":
      return <ListOrdered className="w-3.5 h-3.5" />;
    case "completed":
      return <Check className="w-3.5 h-3.5 text-success-muted-foreground" />;
    default:
      return status ? <Brain className="w-3.5 h-3.5" /> : null;
  }
}

export function getStatusMessage(status?: string, locale: UiLocale = "en"): string | null {
  switch (status) {
    case "searching":
      return translate(locale, "chat.status.searching");
    case "reading":
      return translate(locale, "chat.status.reading");
    case "planning":
      return translate(locale, "chat.status.planning");
    case "thinking":
      return translate(locale, "chat.status.thinking");
    case "generating":
      return translate(locale, "chat.status.generating");
    case "writing":
      return translate(locale, "chat.status.writing");
    case "retrieving":
      return translate(locale, "chat.status.retrieving");
    case "embedding":
      return translate(locale, "chat.status.embedding");
    case "ranking":
      return translate(locale, "chat.status.ranking");
    case "completed":
      return translate(locale, "chat.status.completed");
    default:
      return status ? status.replace(/_/g, " ") : null;
  }
}
