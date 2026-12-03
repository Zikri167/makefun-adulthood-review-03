import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Would not recommend: I buy spinach full of hope every Sunday and throw it away unopened every Friday.";

function writeEntry(path: string): boolean {
  try {
    const dir = path.slice(0, path.lastIndexOf("/"));
    if (dir) mkdirSync(dir, { recursive: true });
    writeFileSync(path, entry, "utf8");
    return true;
  } catch {
    return false;
  }
}

if (!writeEntry("/output/entry.txt")) {
  if (!writeEntry("./output/entry.txt")) {
    writeFileSync("./entry.txt", entry, "utf8");
  }
}
