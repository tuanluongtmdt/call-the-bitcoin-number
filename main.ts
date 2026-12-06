// Call the Bitcoin number — entry generator (Node 22).
// Deterministically writes one definite Bitcoin price call for
// 00:00 UTC on 8 December 2026, plus one sentence of reasoning,
// to /output/entry.txt. No network, no files read outside the repo.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "Bitcoin: $41,850 at 00:00 UTC on 8 December 2026. After breaking $50,000 and $45,000 in two days on a record $4B capitulation day, forced selling and ETF outflows drag price toward the $40,940 support cluster.";

const OUT_PATH = "/output/entry.txt";

// Self-check against the competition gate: UTF-8 text, 1-280 chars,
// not only whitespace. Fail loudly instead of writing a bad entry.
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280 || ENTRY_TEXT.trim().length === 0) {
  console.error(`Gate check failed: entry is ${ENTRY_TEXT.length} chars (must be 1-280, non-blank).`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY_TEXT, "utf8");
console.log(`Wrote ${OUT_PATH} (${ENTRY_TEXT.length} chars)`);
