// One Word Monday — entry program.
// Writes exactly one word, "Snoozegeddon", to /output/entry.txt.
// No trailing newline: the file holds exactly the word, 12 bytes,
// inside the sealed gate of 1 to 16 characters.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this word: Monday morning is a snooze-button apocalypse —
// the alarm goes off, the hand hits snooze, the world ends for
// nine more minutes, again and again. One word, instantly Monday.
const WORD: string = "Snoozegeddon";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath: string = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, WORD, { encoding: "utf8", mode: 0o644 });
// Force 0644: writeFileSync's mode is masked by the process umask,
// and the grader requires every file under /output to be 0644.
chmodSync(entryPath, 0o644);
