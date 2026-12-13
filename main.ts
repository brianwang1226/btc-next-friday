import { writeFileSync, mkdirSync } from "node:fs";

// One-line Bitcoin call for next Friday (Dec 18): an exact price plus the
// sharpest reason. Price grounded in CoinGecko 2026-12-13 08:30 CST:
// BTC $47,727, 7-day range $43,098-$50,894, holding above $47,000.
// No trailing newline, so the entry stays exactly one line.
const line = "Bitcoin prints $49,200 next Friday — it bounced 18% off this week's $43,098 low and held $47,000.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line);
