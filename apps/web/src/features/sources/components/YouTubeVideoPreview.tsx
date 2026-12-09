import { Card } from "@/shared/components/ui/card";
import { Empty, EmptyDescription } from "@/shared/components/ui/empty";
import { useI18n } from "@/shared/i18n/useI18n";
import { youTubeEmbedSrc } from "@/shared/utils/youtubeEmbed";

interface YouTubeVideoPreviewProps {
  videoId: string;
  title?: string;
}

export function YouTubeVideoPreview({ videoId, title }: YouTubeVideoPreviewProps) {
  const { t } = useI18n();
  return (
    <Card
      variant="flush"
      role="region"
      aria-label={t("sources.youtube.previewAria")}
      data-testid="youtube-video-preview"
    >
      <div className="relative aspect-video w-full bg-muted">
        <iframe
          src={youTubeEmbedSrc(videoId)}
          title={title ?? t("sources.youtube.defaultTitle")}
          loading="lazy"
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </Card>
  );
}

interface YouTubeEmbedUnavailableProps {
  url: string;
}

export function YouTubeEmbedUnavailable({ url }: YouTubeEmbedUnavailableProps) {
  const { t } = useI18n();
  return (
    <Empty
      role="region"
      aria-label={t("sources.youtube.unavailableAria")}
      data-testid="youtube-embed-unavailable"
    >
      <EmptyDescription>
        {t("sources.youtube.unavailablePrefix")}{" "}
        <a href={url} target="_blank" rel="noopener noreferrer">
          {t("sources.youtube.openInNewTab")}
        </a>
      </EmptyDescription>
    </Empty>
  );
}
