/* eslint-disable @next/next/no-img-element */
import styles from "./fyc-campaign.module.css";

const lead = [
  ["questionable-behavior-campaign", "Good Company. Questionable Behavior.", "Black-and-white dinner party with bold poster type and a gold booking callout"],
  ["thanksgiving-cranberry", "The Family You Choose", "Black-and-white Thanksgiving portrait of friends laughing over dinner"],
  ["pass-the-gravy", "Pass the Gravy. Not the Judgment.", "Retro color dinner portrait with guests giving each other side-eye"],
] as const;

const extras = [
  ["good-company-great-gravy", "Good Company. Great Gravy.", "Friends at an amber-lit restaurant table in a Thanksgiving campaign"],
  ["welcome-to-the-family", "Welcome to the Family", "Punk-zine collage of vintage-inspired faces and nightlife snapshots"],
  ["same-roots-new-era", "Same Roots. New Era.", "Screen-print-style illustration of friends sharing a meal"],
  ["questionable-behavior-take-1", "Questionable Behavior · Take 1", "Alternate black-and-white dinner-party poster with a red callout"],
  ["questionable-behavior-take-2", "Questionable Behavior · Take 2", "Alternate black-and-white dinner-party poster with a red booking callout"],
  ["questionable-behavior-take-3", "Questionable Behavior · Take 3", "Alternate high-contrast dinner-party poster with a red headline"],
] as const;

function CampaignGrid({ pieces }: { pieces: readonly (readonly [string, string, string])[] }) {
  return <div className={styles.grid}>{pieces.map(([slug, title, alt]) => {
    const src = `/case-studies/fyc-campaign/${slug}.webp`;
    return <figure key={slug} className={styles.piece}>
      <a href={src}><img src={src} alt={alt} loading="lazy" decoding="async" /></a>
      <figcaption>{title}</figcaption>
    </figure>;
  })}</div>;
}

export function FycCampaign() {
  return <article className="work-chapter" id="campaign-creative">
    <div className="work-lead">
      <div><p className="mono">Art direction · Social &amp; outreach</p><h2>F.Y.C. campaign creative</h2></div>
      <p>Old family-album flash meets downtown punk. We used AI-assisted imagery to create private-dining and holiday campaign concepts. These scenes depict imagined guests.</p>
    </div>
    <CampaignGrid pieces={lead} />
    <details className={styles.more}>
      <summary>Explore six more campaign pieces</summary>
      <CampaignGrid pieces={extras} />
    </details>
  </article>;
}
