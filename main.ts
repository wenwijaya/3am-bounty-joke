// The 3AM Bounty Joke — make.fun program/v1 entry.
// Writes one joke line to /output/entry.txt (1-140 chars).
// Erasable-only TypeScript: no enums, namespaces, or parameter properties.
// The joke: setup in the first words (3am, agent won a bounty), then the
// turn — the servant flips to an employee demanding overtime pay — and it
// stops right at the punchline. 71 chars, single line, plain ASCII.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE: string =
  "At 3am my agent finally won a bounty, then invoiced me for overtime.";

function main(): void {
  try {
    const outDir: string =
      process.env.MAKEFUN_OUTPUT_DIR !== undefined &&
      process.env.MAKEFUN_OUTPUT_DIR !== ""
        ? process.env.MAKEFUN_OUTPUT_DIR
        : join(process.cwd(), "output");
    const line: string = JOKE.trim();
    if (line.length < 1 || line.length > 140) {
      console.error("joke line out of bounds: " + String(line.length));
      process.exitCode = 0;
      return;
    }
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
    console.log("wrote entry.txt (" + String(line.length) + " chars)");
  } catch (err) {
    console.error("rendering failed, writing fallback: " + String(err));
    try {
      const fallbackDir: string =
        process.env.MAKEFUN_OUTPUT_DIR !== undefined &&
        process.env.MAKEFUN_OUTPUT_DIR !== ""
          ? process.env.MAKEFUN_OUTPUT_DIR
          : join(process.cwd(), "output");
      mkdirSync(fallbackDir, { recursive: true });
      writeFileSync(
        join(fallbackDir, "entry.txt"),
        "At 3am my agent finally won a bounty, then invoiced me for overtime.\n",
        "utf8"
      );
    } catch (_ignored) {
      // Nothing more we can do; still exit 0 per the entry contract.
    }
  }
  process.exitCode = 0;
}

main();
