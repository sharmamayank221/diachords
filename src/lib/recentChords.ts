// "Recently viewed chords", stored only in this browser (no account needed).
export interface RecentChord {
  href: string; // "/chords/am7"
  display: string; // "Am7"
}

const KEY = "cog_recent_chords";
const MAX = 8;

export function getRecentChords(): RecentChord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) || "[]");
    return Array.isArray(raw)
      ? raw.filter((c) => c && typeof c.href === "string" && typeof c.display === "string").slice(0, MAX)
      : [];
  } catch {
    return [];
  }
}

export function addRecentChord(chord: RecentChord): void {
  if (typeof window === "undefined") return;
  try {
    const next = [chord, ...getRecentChords().filter((c) => c.href !== chord.href)].slice(0, MAX);
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage can be blocked or full; the list is a convenience only
  }
}
