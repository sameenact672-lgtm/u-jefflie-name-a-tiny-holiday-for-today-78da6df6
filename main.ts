import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tiny Lantern Night: put a tea light in a jam jar at dusk, carry it room to room, and name one small thing that glowed today.";

const chars = [...line].length;
if (chars < 1 || chars > 140 || !line.trim()) {
  throw new Error(`entry breaks the limit: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
