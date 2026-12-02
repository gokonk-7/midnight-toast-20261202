// The Midnight Toast Recipe Contest
// make.fun competition: u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
//
// One short toast recipe. The angle: a satay skewer rebuilt on toast —
// salty peanut butter, a soy-sauce drizzle, honey, and a slow chilli
// burn, all on one thick slice of white bread. Street-food flavours from
// the pantry, five minutes, no pan, no fuss.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE =
  "Midnight Satay Toast\n\n" +
  "Toast 1 thick slice of white bread until golden at the edges. Spread on 2 tbsp crunchy peanut butter, edge to edge, while the toast is still hot. Drizzle 1 tsp soy sauce, then 1 tsp honey, and let them pool and sink into the peanut butter. Scatter a pinch of chilli flakes over the top, so every bite ends with a little heat. Salty, sweet, a slow burn — a satay skewer rebuilt on toast in five minutes, no pan, no fuss. Eat it warm, standing up, over the sink.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");

console.log(RECIPE);
console.log(`characters: ${[...RECIPE].length}`);
