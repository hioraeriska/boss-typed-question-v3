import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fifth snooze: the clock stops ringing and starts covering.
const text =
  "Rang 6:30, 6:39, 6:48, 6:57, 7:06. Boss typed '?' at 7:41. I'm not your alarm, I'm your alibi.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), `${text}\n`, "utf8");
