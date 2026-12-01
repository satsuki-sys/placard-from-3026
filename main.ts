import { mkdirSync, writeFileSync } from "node:fs";

const CARD =
  "Bidet toilet seat, Japan, 2026: a heated porcelain seat whose wall-mounted panel offered rear, front, oscillating and pulsating warm-water sprays, each adjustable in pressure and temperature, which its household operated daily without once reading the instructions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CARD, "utf8");
