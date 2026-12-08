import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "The new hire asked where the fun happens around here, so we pointed at the fire-drill schedule.";

// The gate wants one UTF-8 text of 1 to 280 characters: collapse any stray
// whitespace to single spaces so the entry is always exactly one line.
const line = joke.replace(/\s+/g, " ").trim().slice(0, 280);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
