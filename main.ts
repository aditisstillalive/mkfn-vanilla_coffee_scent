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
  { amount: "1", item: "5 x 2 cm orange peel strip, no pith" },
];

const STEPS: string[] = [
  "Bring the water to a bare simmer (small bubbles) in a small saucepan.",
  "Add beans, cardamom and peel; after 5 min stir the vanilla into the water.",
  "Keep on lowest heat, uncovered; add 125 ml hot water every 30 min. Lasts 3 h.",
  "Balance: coffee too sharp? add 1 tsp vanilla. Too sweet? add 5 beans.",
];

const SCENT =
  "Espresso crema first, then warm vanilla custard, lifted by cool cardamom and a thin thread of orange.";

const SAFETY = "Never leave it unattended or let it boil dry. Room scent only, not for skin.";

const text = [
  "Vanilla-Coffee Simmer Pot",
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
