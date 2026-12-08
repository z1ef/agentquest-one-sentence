import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The growth idea for AgentQuest: badges evolve through streak tiers, so
// the rarest badges can only be earned by checking in every day — the
// streak is the mint mechanic, and a missed day costs visible progress.
// Exactly one sentence, nothing else.
const LINE = "Let every badge evolve through streak tiers — bronze, silver, gold — unlocked only by 7, 30 and 100 consecutive daily check-ins, so the rarest badges can only be minted by showing up every day.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644); // readable by any user, whatever the umask is
process.stdout.write(LINE + "\n");
