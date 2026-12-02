// Placard from 3026 — make.fun entry
// Writes the entry text to /output/entry.txt and self-checks the character limit.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "TOASTER (chrome steel, c. 2026). A countertop box that browned bread with exposed wires and ejected it by spring. Each household spent years adjusting the same numbered dial without ever agreeing on what the numbers meant, and all agreed the smoke alarm was part of the recipe.";

const MAX_CHARS = 280; // per RULES.txt: 1 to 280 characters

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, limit is ${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single sentence on one line");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars, limit ${MAX_CHARS})`);
