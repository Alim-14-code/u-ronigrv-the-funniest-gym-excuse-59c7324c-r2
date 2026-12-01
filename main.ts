// Gym Excuse R2 — the one-line excuse, written to /output/entry.txt.
// R2 replaces the R1 legal joke (legs filing a restraining order) with a
// physical-comedy image instead: every grocery bag carried in a single trip,
// fingers left shaped like the plastic handles. One premise, one vivid detail,
// payoff on the final words — a line a real person would actually say.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I can't go to the gym today — I carried every grocery bag in one trip, and my fingers are still shaped like the handles.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
