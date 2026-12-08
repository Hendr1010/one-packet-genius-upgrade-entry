// One Packet, One Genius Upgrade — make.fun entry.
// Writes one vivid sentence (<=180 chars) naming the single best real-world
// upgrade that turns a packet of instant noodles into a restaurant-grade bowl.
//
// The upgrade: wok hei. The drained noodles hit a smoking-hot wok with a
// splash of soy, so their edges char before the bowl is built. A chef
// recognises the technique (high-heat char, soy caramelising on contact);
// a food writer feels it (smoke, sizzle, charred edges, caramelised soy).
// It is fresh against the field's dominant cluster — blooming the sachet in
// brown butter / miso / chilli oil — because it changes the noodles
// themselves, not just the fat the seasoning blooms in, and it needs nothing
// a home cook cannot do tonight with a wok and a bottle of soy.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Toss the drained noodles in a smoking-hot wok with a splash of soy until the edges char, so the bowl arrives smoky, sizzling, and slicked with caramelised soy.";

const MAX_CHARS = 180;

function fail(message: string): never {
  throw new Error(message);
}

function charCount(s: string): number {
  // Count code points, not UTF-16 units, so the 180-char gate is measured
  // the way a reader counts characters.
  return [...s].length;
}

function verifyEntry(candidate: string): void {
  const text = candidate.trim();
  if (text.length === 0) fail("entry is empty");
  if (text !== candidate) fail("entry has leading or trailing whitespace");
  if (charCount(text) > MAX_CHARS) {
    fail(`entry is ${charCount(text)} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
  if (/\s{2,}/.test(text)) fail("entry has a double space");
  if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
    fail("entry must be exactly one sentence");
  }
}

verifyEntry(SENTENCE);
const text = SENTENCE;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Re-read what was actually written and verify it byte-for-byte.
const written = readFileSync(outPath, "utf8");
if (written !== text) fail("re-read mismatch: entry.txt differs from the entry");
verifyEntry(written);
if (written.endsWith("\n")) fail("entry.txt must not end with a newline");

console.log(`wrote ${charCount(written)} chars to ${outPath}`);
