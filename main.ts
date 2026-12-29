// GoBull.ai waitlist quote post entry.
// The promo post lives on X; this program records it and writes the entry file.
import { mkdirSync, writeFileSync } from "node:fs";

const POST_URL = "https://x.com/bshnyny260510/status/2137735339100066182";
const ACCOUNT = "@bshnyny260510";
const MENTION = "@GoBull_AI";

function entryText(): string {
  return [
    `Quote post: ${POST_URL}`,
    `Account: ${ACCOUNT}`,
    `Mentions: ${MENTION}`,
    "Angle: a waitlist spot is cheapest before the crowd arrives; joining early costs a click, joining late costs the queue.",
  ].join("\n");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, entryText() + "\n", "utf8");
} catch {
  // Sandbox may mount /output read-only in local runs; stdout still carries it.
}
console.log(entryText());
