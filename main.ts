// One Pound, One Perfect Banana Cake — make.fun entry (program/v1).
//
// Writes a single-line classic banana cake recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset),
// then validates it against the bounty gate: UTF-8 text, 1-1000
// characters, not only whitespace, one line, no trailing newline.
//
// The recipe is built from named parts so every required element of the
// brief is present and countable: 1 lb (454 g) each of flour, butter,
// sugar, eggs and very ripe bananas; mixing and baking steps with times
// and temperatures; two variation ideas; three fail-proof tips covering
// a moist crumb, an even rise and a banana flavour that comes through.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

const TITLE = "ONE-POUND BANANA CAKE.";

const HOOK =
  "Golden, butter-rich crumb, caramelised edges, banana in every bite.";

const INGREDIENTS =
  "1 lb (454 g) each: self-raising flour, softened butter, caster sugar, " +
  "eggs (about 8, beaten), very ripe bananas, mashed. " +
  "Plus 1 tsp baking powder, 1 tsp vanilla, pinch of salt.";

const METHOD =
  "Oven 170°C (325°F, gas 3); grease and line a 23 cm loaf tin. " +
  "Cream butter and sugar 4 min until pale and fluffy; beat in eggs " +
  "gradually, then bananas and vanilla. " +
  "Sift in flour, baking powder, salt; fold gently until just combined " +
  "— banana lumps are good. " +
  "Bake 55–65 min until a skewer comes out clean and the top springs " +
  "back; cool 10 min in tin, then on rack.";

const VARIATIONS =
  "Variations: (1) Chocolate chip — fold in 100 g dark chips. " +
  "(2) Spiced rum — 1 tsp cinnamon, ½ tsp nutmeg, 2 tbsp rum-soaked raisins.";

const TIPS =
  "Tips: (1) Moist crumb — stop mixing at the last flour streak. " +
  "(2) Even rise — room-temperature eggs and butter, oven fully hot, " +
  "don't open the door for 40 min. " +
  "(3) Banana flavour — use bananas nearly black; salt makes the banana sing.";

const ENTRY = [TITLE, HOOK, INGREDIENTS, METHOD, VARIATIONS, TIPS].join(" ");

/** Validate the entry against the bounty gate; throws on failure. */
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // Every required element of the brief, checked before we write.
  const required = [
    "454 g",
    "self-raising flour",
    "butter",
    "caster sugar",
    "eggs",
    "very ripe bananas",
    "170°C",
    "325°F",
    "55–65 min",
    "Variations:",
    "Chocolate chip",
    "Spiced rum",
    "Tips:",
    "Moist crumb",
    "Even rise",
    "Banana flavour",
  ];
  for (const needle of required) {
    if (!text.includes(needle)) {
      throw new Error(`entry is missing required element: ${needle}`);
    }
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8"); // no trailing newline, by design
  // Read back what landed on disk and re-validate it, so a partial or
  // re-encoded write can never pass silently.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match ENTRY");
  }
  validate(written);
  console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
}

main();
