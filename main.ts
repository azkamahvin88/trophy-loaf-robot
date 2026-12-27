// Trophy Loaf, Slightly Leaning: one image of a tiny flour-dusted robot
// proudly presenting its lopsided sourdough. Copies the picture out.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = "/output/entry.png";

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log(`Trophy Loaf, Slightly Leaning: wrote ${target}`);
