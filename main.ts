import { mkdirSync, writeFileSync } from "node:fs";

const line = "Toast a soft bun; smash 45g beef thin till lacy, salt, flip once, melt American cheese; add pickles, onion, ketchup, mustard; wrap 60 seconds to steam.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
