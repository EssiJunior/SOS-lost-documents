// Checks WCAG contrast of the colour tokens in app/globals.css, in both themes.
// Usage: node scripts/check-contrast.mjs   (exits 1 if a pairing fails)
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

/** Hex tokens declared in the first block that matches `selector {`. */
function tokens(selector) {
  const start = css.indexOf(`${selector} {`);
  const body = css.slice(start, css.indexOf("\n}", start));
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
}

const light = tokens(":root");
const dark = { ...light, ...tokens('[data-theme="dark"]') };

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

// [foreground, background, minimum ratio, what it is]
const AAA = 7, AA = 4.5, UI = 3;
const pairs = [
  ["ink", "paper", AAA, "body text"],
  ["grey-5", "paper", AAA, "muted text"],
  ["text-dim", "paper", AAA, "meta labels"],
  ["ink", "grey-1", AAA, "text on raised surface"],
  ["grey-5", "grey-1", AA, "muted text on raised surface"],
  ["paper", "ink", AAA, "text on ink"],
  ["on-signal", "signal", AAA, "text on signal band"],
  ["field-border", "paper", UI, "form control border"],
  ["signal-black", "signal-light", AAA, "signal badge"],
  ["signal-dark", "paper", AA, "signal text"],
  ...["amber", "mint", "violet", "coral"].flatMap((h) => [
    [`${h}-black`, `${h}-light`, AAA, `${h} badge`],
    [`${h}-black`, `${h}-white`, AAA, `${h} plate`],
    [`${h}-dark`, "paper", AA, `${h} text`],
  ]),
];

let failed = 0;
for (const [theme, t] of [["light", light], ["dark", dark]]) {
  for (const [fg, bg, min, label] of pairs) {
    const a = t[fg];
    const b = t[bg];
    if (!a || !b) {
      console.log(`?? ${theme.padEnd(5)} ${fg} on ${bg}: token missing`);
      failed++;
      continue;
    }
    const r = ratio(a, b);
    if (r < min) failed++;
    console.log(`${r >= min ? "ok" : "XX"} ${theme.padEnd(5)} ${r.toFixed(2).padStart(5)} >= ${min}  ${fg} on ${bg} (${label})`);
  }
}
process.exit(failed ? 1 : 0);
