// The One-Sentence Office Joke-Off — entry program.
// Writes exactly one original office-life joke (one sentence) to entry.txt.
//
// The joke: a performance review tells the narrator to "be more visible",
// and they take it literally — replying-all to emails they were only CC'd
// on. The setup sounds like earnest career advice; the payoff is a small,
// very recognisable act of office self-sabotage. Short, sharp, no filler.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Compose the joke from setup + payoff so each half earns its place.
const SETUP = "My review said I need to be more visible";
const PAYOFF = "so now I reply-all to emails I was only CC'd on";
const JOKE = `${SETUP}, ${PAYOFF}.`;

// Gate from the bounty rules: 1–199 UTF-8 chars, exactly one sentence,
// not only whitespace. Fail loudly instead of writing an invalid entry.
function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`joke must be 1-199 chars, got ${text.length}`);
  }
  if (/^\s*$/.test(text)) throw new Error("joke must not be only whitespace");
  const sentenceEnds = (text.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1) {
    throw new Error(`joke must be exactly one sentence, got ${sentenceEnds} terminators`);
  }
}

validate(JOKE);

// Honour the grader's output dir; fall back to output/ next to main.ts.
// Only ever write the file inside the dir — never chmod or delete the dir.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
