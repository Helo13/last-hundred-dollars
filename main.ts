import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'd spend my last $100 on a domain name, a pot of instant noodles, and the stubborn belief that it's enough.";

if (LINE.trim().length === 0) {
  console.error("error: entry line is blank");
  process.exit(1);
}
if (LINE.length < 1 || LINE.length > 180) {
  console.error(`error: entry line is ${LINE.length} chars, must be 1-180`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
