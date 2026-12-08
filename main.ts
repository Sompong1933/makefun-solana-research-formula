// The Daily Solana Research Formula — make.fun entry
// Writes one daily Solana research workflow formula to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The formula (584 characters): a daily 07:00 UTC loop that pulls SOL/top-20
// price, volume and funding from Birdeye and Jupiter, scans Helius and
// Solscan for whale transfers over $250k, new mints and holder shifts, ranks
// Dexscreener pairs by volume over 3x the 7-day median with liquidity over
// $100k, checks LunarCrush sentiment and acts only on two-source signals,
// ignores moves under 2% and single-source hype, routes Telegram alerts
// (high-severity instantly, low-severity in an 18:00 UTC digest, 4h cooldown
// per token, dedup by mint), retries twice on missing data then flags
// degraded mode, and logs outcomes to retune weekly. Quiet days run too.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Daily Solana loop, 07:00 UTC: (1) pull SOL/top-20 price, volume, funding from Birdeye, Jupiter; (2) scan Helius/Solscan: whale transfers over $250k, new mints, holder shifts; (3) rank Dexscreener pairs: volume over 3x the 7-day median, liquidity over $100k; (4) LunarCrush sentiment; act only on two-source signals; (5) ignore moves under 2% and single-source hype; (6) Telegram: high-severity instantly, low-severity in an 18:00 UTC digest, 4h cooldown/token, dedup by mint; (7) missing data: retry twice, then flag degraded mode; (8) log outcomes, retune weekly. Quiet days run too.";

// Validate the gate before writing anything: UTF-8 text, 1-600 characters,
// not only white space (the sealed scorer's Valid column).
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${ENTRY.length}`);
}
if (!ENTRY.includes("Birdeye") || !ENTRY.includes("Telegram")) {
  throw new Error("entry must name its data sources and alert routing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the validated entry");
}
console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
