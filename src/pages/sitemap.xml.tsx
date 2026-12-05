import type { GetServerSideProps } from "next";
import getIDs from "@/helpers/getIDs";
import { KEYS, keyPath } from "@/helpers/keyPaths";
import { CHORD_INDEX, type ChordCategory } from "@/helpers/chordSearch";

const SITE_URL = "https://chordsofguitar.com";

// Most-wanted pages first, with higher priority, so crawlers find the tools quickly
const STATIC_PAGES: { path: string; priority: number; changefreq: string }[] = [
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/chords", priority: 0.9, changefreq: "weekly" },
  // per-key chord library pages (C is /chords itself)
  ...KEYS.filter((k) => k !== "C").map((k) => ({
    path: keyPath(k),
    priority: 0.8,
    changefreq: "monthly",
  })),
  { path: "/tuner", priority: 0.9, changefreq: "monthly" },
  { path: "/metronome", priority: 0.9, changefreq: "monthly" },
  { path: "/scales", priority: 0.8, changefreq: "monthly" },
  { path: "/practice", priority: 0.8, changefreq: "monthly" },
  { path: "/jam", priority: 0.8, changefreq: "weekly" },
  { path: "/ear-training", priority: 0.8, changefreq: "monthly" },
  { path: "/chord-recognition", priority: 0.8, changefreq: "monthly" },
];

// Chord pages share one template, so don't ask crawlers to treat all ~550 as equally important.
// Common chords get the highest priority; slash chords are left out of the sitemap (still
// indexable and linked from the related-chords lists, so Google can find them when searched for).
const CHORD_PRIORITY: Record<ChordCategory, number | null> = {
  Basic: 0.8,
  "Sus & add": 0.6,
  Extended: 0.5,
  "Dim, aug & altered": 0.4,
  Slash: null,
};
const CHORD_CATEGORY_BY_PATH = new Map(CHORD_INDEX.map((c) => [c.href, c.category]));

function buildSitemap(chordIds: string[]): string {
  const urls = [
    ...STATIC_PAGES.map(
      (p) => `<url><loc>${SITE_URL}${p.path}</loc><changefreq>${p.changefreq}</changefreq><priority>${p.priority.toFixed(1)}</priority></url>`
    ),
    ...chordIds.flatMap((id) => {
      const category = CHORD_CATEGORY_BY_PATH.get(`/chords/${id}`);
      const priority = category ? CHORD_PRIORITY[category] : CHORD_PRIORITY["Dim, aug & altered"];
      if (priority === null) return [];
      return [`<url><loc>${SITE_URL}/chords/${encodeURIComponent(id)}</loc><changefreq>monthly</changefreq><priority>${priority.toFixed(1)}</priority></url>`];
    }),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const ids: string[] = await getIDs();
  res.setHeader("Content-Type", "application/xml");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
  res.write(buildSitemap(ids));
  res.end();
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
