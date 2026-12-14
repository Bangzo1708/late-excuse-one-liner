import { chmodSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
const entry: string =
  "Sorry I'm late: I arrived early at the wrong identical coffee shop and spent 20 minutes looking punctual for nobody.";

const entryPath: string = join(outputDir, "entry.txt");
writeFileSync(entryPath, entry, "utf8");
chmodSync(entryPath, 0o644);
