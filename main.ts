import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "I have to skip — my fridge started making a noise that sounds expensive, and I need to be home when it confesses.";

// The gate only accepts 1-140 characters: fail loudly instead of
// submitting an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
