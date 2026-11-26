import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Emberford's next-door volcano erupts every Tuesday at 4:12 p.m.; the council asked it in writing to keep quiet past nine, and it denies aiming at you.";

mkdirSync("/output", { recursive: true });
const target = "/output/entry.txt";
writeFileSync(target, ENTRY, "utf8");
chmodSync(target, 0o644);

// v3: denial + you — the volcano answers the council's letter.
