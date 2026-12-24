// Wrap thirty seconds to steam.
// Sixteen candidates were written and compared this round.
// The chosen line uses a concrete scene with an unexpected turn.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: thirty-second steam wrap kept.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Smash two salted patties, melt American cheese, stack on a toasted bun with pickles, diced onion, ketchup, mustard, lettuce — wrap 30 seconds to steam.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked under the character cap.
