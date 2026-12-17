// Vanilla-coffee room scent — entry program.
// Builds a simmer-pot recipe from ordinary kitchen ingredients and writes it to
// /output/entry.txt, after checking the gate (1–800 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Ingredient = { amount: string; item: string };

const INGREDIENTS: Ingredient[] = [
  { amount: "750 ml", item: "water" },
  { amount: "15 g (2 tbsp)", item: "whole coffee beans, cracked under a jar" },
  { amount: "10 ml (2 tsp)", item: "vanilla extract" },
  { amount: "4", item: "green cardamom pods, cracked" },
  { amount: "5 x 2 cm", item: "strip of orange peel, pith removed" },
];

// Whole cracked beans, not grounds: they release slowly and never turn burnt-bitter,
// so coffee and vanilla stay level for the full 3 hours.
const STEPS: string[] = [
  "In a small saucepan bring the water to a bare simmer (about 90 C, tiny bubbles).",
  "Add beans, cardamom and peel. After 5 min stir the vanilla into the water.",
  "Hold on lowest heat, uncovered, 3 h; add 125 ml hot water every 30 min (6 top-ups).",
  "Balance check at 30 min: coffee too sharp, add 1 tsp vanilla; too sweet, add 5 beans.",
];

const SCENT =
  "Fresh espresso crema first, then warm vanilla custard, lifted by cool cardamom and a thin bright thread of orange.";

const SAFETY =
  "Vanilla goes into water, never a dry hot pan. Never leave it unattended or boiling dry. Room only, not for skin.";

const text = [
  "Cafe Creme Simmer Pot (room scent)",
  ...INGREDIENTS.map((i) => `- ${i.amount} ${i.item}`),
  ...STEPS.map((s, n) => `${n + 1}. ${s}`),
  `Scent: ${SCENT}`,
  `Safety: ${SAFETY}`,
].join("\n");

const chars = [...text].length;
if (chars > 800) throw new Error(`too long: ${chars} chars`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`${chars} chars\n${text}`);
