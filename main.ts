// Pets Complain — a cat, a laptop, and one unfair accusation.
import { mkdirSync, writeFileSync } from "node:fs";

// One line, one laugh: a cat's complaint about its human.
// Deterministic: the same line on every run, no input, no network.
const LINE =
  "I sat on your laptop once and now I'm 'the reason you missed the deadline.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
