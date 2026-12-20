// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "emergency: you said 'walk' in your sleep at 3am, so i've been sitting by the door with my leash ever since. this is legally binding. bring treats.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}
