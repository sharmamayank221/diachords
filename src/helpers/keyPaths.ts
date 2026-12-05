// Chord-library keys and their URLs. Kept out of the ChordLibrary component so pages that only
// need a link (chord pages, the sitemap) don't bundle the whole library UI.
export const KEYS = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];

// URL-safe form of a key ("C#" → "csharp")
export const keySlug = (k: string) => k.toLowerCase().replace("#", "sharp");
export const keyFromSlug = (s?: string | string[]) => KEYS.find((k) => keySlug(k) === String(s ?? "").toLowerCase());

// C lives at /chords; every other key has its own pre-rendered page
export const keyPath = (k: string) => (k === "C" ? "/chords" : `/chords/key/${keySlug(k)}`);
