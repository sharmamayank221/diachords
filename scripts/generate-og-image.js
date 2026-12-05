// Generates public/og-default.png (1200x630), the default social share card.
// Run: node scripts/generate-og-image.js
const path = require("path");
const sharp = require("sharp");

const W = 1200, H = 630;
const GREEN = "#1BD79E";

// A decorative C-major chord diagram (x32010) drawn on the right
const gx = 800, gy = 150, cell = 62, strings = 6, frets = 5;
let diagram = "";
for (let s = 0; s < strings; s++) {
  const x = gx + s * cell;
  diagram += `<line x1="${x}" y1="${gy}" x2="${x}" y2="${gy + frets * cell}" stroke="#4a4a4a" stroke-width="3"/>`;
}
for (let f = 0; f <= frets; f++) {
  const y = gy + f * cell;
  diagram += `<line x1="${gx}" y1="${y}" x2="${gx + (strings - 1) * cell}" y2="${y}" stroke="${f === 0 ? "#e8e8e8" : "#4a4a4a"}" stroke-width="${f === 0 ? 8 : 3}"/>`;
}
// frets low E..high E: x 3 2 0 1 0 ; fretted dots (string index, fret)
[[1, 3], [2, 2], [4, 1]].forEach(([s, f]) => {
  diagram += `<circle cx="${gx + s * cell}" cy="${gy + (f - 0.5) * cell}" r="22" fill="${GREEN}"/>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#0b0b0b"/><stop offset="1" stop-color="#16231f"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="0" y="0" width="14" height="${H}" fill="${GREEN}"/>
  <text x="80" y="250" font-size="84" font-weight="700" fill="#ffffff" font-family="Georgia, 'Times New Roman', serif">ChordsofGuitar</text>
  <text x="80" y="330" font-size="38" fill="${GREEN}" font-family="Helvetica, Arial, sans-serif">Chords, scales &amp; backing tracks</text>
  <text x="80" y="450" font-size="30" fill="#b5b5b5" font-family="Helvetica, Arial, sans-serif">Free guitar tuner · metronome</text>
  <text x="80" y="495" font-size="30" fill="#b5b5b5" font-family="Helvetica, Arial, sans-serif">ear training · jam along</text>
  <text x="80" y="570" font-size="28" fill="#6f6f6f" font-family="Helvetica, Arial, sans-serif">chordsofguitar.com</text>
  ${diagram}
</svg>`;

sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile(path.join(__dirname, "..", "public", "og-default.png"))
  .then(() => console.log("wrote public/og-default.png"));
