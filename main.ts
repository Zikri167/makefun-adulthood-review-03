// Adulthood, Reviewed in One Sentence
// Writes the review line to /output/entry.txt (UTF-8, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Would not recommend: I pay rent every month to house a chair buried in laundry I am too tired to fold.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
