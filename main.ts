// One Line Only: The Late-for-Work Excuse
// Writes a single funny late-for-work excuse to /output/entry.txt.
// Deterministic, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — my smart fridge held my breakfast hostage until I accepted its terms and conditions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
