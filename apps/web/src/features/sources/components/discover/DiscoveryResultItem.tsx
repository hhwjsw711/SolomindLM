import { Check, ExternalLink, GraduationCap, Plus, Quote } from "lucide-react";
import { useId } from "react";
import { Favicon } from "@/shared/components/Favicon";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Item, ItemActions, ItemContent, ItemMedia } from "@/shared/components/ui/item";
import { Spinner } from "@/shared/components/ui/spinner";
import { useI18n } from "@/shared/i18n/useI18n";
import type { UnifiedDiscoveryResult } from "@/shared/types/index";
import {
  accessInfo,
  formatAcademicByline,
  getHostname,
  isSnippetMeaningful,
  relevanceLevel,
} from "./discoveryFormat";

interface DiscoveryResultItemProps {
  result: UnifiedDiscoveryResult;
  selected: boolean;
  inNotebook: boolean;
  adding: boolean;
  limitReached: boolean;
  /** Disables the row's Add for reasons other than the limit (no notebook, bulk add running). */
  disabled?: boolean;
  onToggle: () => void;
  onAdd: () => void;
}

export function DiscoveryResultItem({
  result,
  selected,
  inNotebook,
  adding,
  limitReached,
  disabled = false,
  onToggle,
  onAdd,
}: DiscoveryResultItemProps) {
  const { locale, t } = useI18n();
  const checkboxId = useId();
  const hostname = getHostname(result.url).replace(/^www\./, "");
  const title = result.title || hostname;
  const byline = formatAcademicByline(result);
  const access = accessInfo(result, locale);
  const showSnippet = isSnippetMeaningful(result.title, result.snippet);
  const citations = result.metadata.citationCount;

  return (
    <div role="listitem">
      <Item size="sm" className="items-start">
        <label
          htmlFor={checkboxId}
          className="flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 has-data-disabled:cursor-default"
        >
          <ItemMedia>
            <Checkbox
              id={checkboxId}
              checked={selected || inNotebook}
              disabled={inNotebook}
              onCheckedChange={onToggle}
              aria-label={
                inNotebook
                  ? t("discover.item.alreadyInNotebook", { title })
                  : t("discover.item.include", { title })
              }
            />
          </ItemMedia>
          <ItemContent className="min-w-0">
            <div className="flex items-start gap-2">
              {result.sourceType === "academic" ? (
                <span className="flex size-5 shrink-0 items-center justify-center text-muted-foreground">
                  <GraduationCap aria-hidden className="size-4" />
                </span>
              ) : (
                <Favicon url={result.url} size={16} className="mt-0.5" />
              )}
              <span className="line-clamp-2 font-medium">{title}</span>
            </div>
            {byline && <p className="text-sm text-muted-foreground">{byline}</p>}
            {showSnippet && (
              <p className="line-clamp-2 text-sm text-muted-foreground">{result.snippet}</p>
            )}
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="outline">{t(`discover.sourceType.${result.sourceType}`)}</Badge>
              <Badge variant="outline">{hostname}</Badge>
              <Badge variant="outline">
                {t(`discover.item.relevance.${relevanceLevel(result.score)}`)}
              </Badge>
              {access && (
                <Badge
                  variant="outline"
                  title={
                    access.label === "OA PDF" ? t("discover.item.access.oaPdfTitle") : access.title
                  }
                >
                  {access.label === "OA PDF"
                    ? t("discover.item.access.oaPdf")
                    : access.label === "Open access"
                      ? t("discover.item.access.openAccess")
                      : access.label === "External access"
                        ? t("discover.item.access.external")
                        : t("discover.item.access.metadataOnly")}
                </Badge>
              )}
              {citations != null && (
                <Badge variant="outline">
                  <Quote aria-hidden />{" "}
                  {t("discover.item.citations", { count: citations.toLocaleString() })}
                </Badge>
              )}
            </div>
          </ItemContent>
        </label>
        <ItemActions>
          <Button variant="ghost" size="icon-sm" asChild>
            <a
              href={result.url}
              target="_blank"
              rel="noreferrer"
              aria-label={t("discover.item.openNewTab", { title })}
            >
              <ExternalLink aria-hidden />
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={inNotebook || adding || limitReached || disabled}
            aria-label={
              !inNotebook && !adding && !limitReached
                ? t("discover.item.addAria", { title })
                : undefined
            }
            onClick={onAdd}
          >
            {inNotebook ? (
              <>
                <Check aria-hidden /> {t("discover.item.added")}
              </>
            ) : adding ? (
              <>
                <Spinner aria-hidden /> {t("discover.item.adding")}
              </>
            ) : limitReached ? (
              t("discover.item.limitReached")
            ) : (
              <>
                <Plus aria-hidden /> {t("discover.item.add")}
              </>
            )}
          </Button>
        </ItemActions>
      </Item>
    </div>
  );
}
