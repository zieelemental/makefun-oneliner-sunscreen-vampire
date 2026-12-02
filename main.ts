import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that sells sunscreen to a vampire: a sharp twist on the
// vampire's oldest problem (400 years of dodging dawn), with a concrete
// payoff (brunch back on the menu) and a direct buy call.
const LINE =
  "Vampire, you have dodged dawn for 400 years \u2014 one coat of sunscreen and brunch is back on the menu: buy it, sunrise finally works for you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
