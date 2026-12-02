// Sell Sunscreen to a Vampire — a one-line pitch.
//
// Word choice: "400 years" echoes "SPF 400", so the product's number
// answers the vampire's whole lifetime of dodging dawn; "brunch is back
// on the menu" turns the curse into a meal it can finally enjoy in
// daylight; "sunrise finally works for you" flips dawn from enemy to
// employee — and "Buy it" closes the sale outright. The comma before
// "brunch" keeps the line tight: one breath, no filler word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Vampire, 400 years dodging dawn — meet SPF 400: one coat of sunscreen, brunch is back on the menu. Buy it — sunrise finally works for you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
