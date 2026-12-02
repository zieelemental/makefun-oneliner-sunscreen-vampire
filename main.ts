import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that sells sunscreen to a vampire: the SPF number matches the
// vampire's 400 years of dodging dawn (a twist only this buyer gets), with
// a concrete payoff (brunch back on the menu) and a direct buy call.
const LINE =
  "Vampire, 400 years dodging dawn \u2014 meet SPF 400: one coat of sunscreen and brunch is back on the menu. Buy it \u2014 sunrise finally works for you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
