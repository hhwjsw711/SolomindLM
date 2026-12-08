import Marquee from "react-fast-marquee";
import { useI18n } from "@/shared/i18n/useI18n";
import type { StudioTile } from "./landingHomeContent";
import { getLocalizedStudioTiles } from "./landingHomeContentI18n";
import { AccentTitle, SectionHeading } from "./SectionHeading";
import { toneIcon } from "./tone";

function TileCard({ tile }: { tile: StudioTile }) {
  return (
    <div className="mx-2 w-56 rounded-2xl bg-background p-5 shadow-xs ring-1 ring-hairline md:w-66">
      <span className={toneIcon({ tone: tile.tone, className: "size-10 rounded-xl" })}>
        <tile.icon aria-hidden className="size-5" />
      </span>
      <p className="mt-4 font-display text-base font-bold">{tile.title}</p>
      <p className="mt-1 font-serif text-sm leading-normal text-muted-foreground">
        {tile.description}
      </p>
    </div>
  );
}

/**
 * The Studio band: two rows scrolling in opposite directions (#231). It keeps moving under reduced
 * motion (a slow, decorative drift, as before the redesign) and pauses on hover; autoFill repeats the
 * tiles so wide screens never show a gap.
 */
export function StudioMarquee() {
  const { locale, t } = useI18n();
  const studioTiles = getLocalizedStudioTiles(locale);
  const rows = [studioTiles.slice(0, 6), studioTiles.slice(6)] as const;
  return (
    <section
      aria-labelledby="studio-title"
      className="overflow-hidden border-y border-border/50 bg-card py-24 md:py-28"
    >
      <div className="px-6">
        <SectionHeading
          id="studio-title"
          eyebrow={t("landing.studio.eyebrow")}
          title={
            <>
              <AccentTitle
                lead={t("landing.studio.titleLead")}
                accent={t("landing.studio.titleAccent")}
              />
            </>
          }
          sub={t("landing.studio.sub")}
        />
      </div>
      <ul aria-label={t("landing.studio.srLabel")} className="sr-only">
        {studioTiles.map((tile) => (
          <li key={tile.title}>
            {tile.title}: {tile.description}
          </li>
        ))}
      </ul>
      {/* The marquee repeats every tile (and autoFill adds more), so it is hidden from assistive tech. */}
      <div aria-hidden inert className="mt-14 flex flex-col gap-4 mask-x-from-90%">
        {rows.map((row, index) => (
          <Marquee
            key={row[0].title}
            speed={32}
            direction={index === 0 ? "left" : "right"}
            pauseOnHover
            autoFill
          >
            {row.map((tile) => (
              <TileCard key={tile.title} tile={tile} />
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
