import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Brown-Butter Miso Chili-Crisp Fried Rice
3 cups cold cooked rice, broken up.
Sauce: 1 tbsp each white miso, soy, water; 1 tsp each sugar, rice vinegar. Protein: 120g lap cheong diced. Veg: 1/2 cup each peas, corn (frozen). Egg: 2 beaten, salt. Aromatics: 3 garlic, 1 tsp ginger, 1 shallot, 3 scallions (split). Fat: butter 2 tbsp, oil 1, chili crisp 2.
1) High smoking wok: oil + lap cheong 2 min crisp; out. 2) Med-high eggs soft 30 sec; out. 3) Med butter 60-90 sec amber/nutty; shallot, garlic, ginger, scallion whites 30 sec. 4) High rice flat 60 sec; toss 2 min. 5) Sauce round edge, toss 30 sec; all back 1 min. Off heat: chili crisp + greens.
Vary: A) Kimchi Spam: 120g Spam; 1/2 cup kimchi squeezed at 4; no vinegar. B) Thai Shrimp: 150g shrimp seared 90 sec; 1 tbsp fish sauce for miso; 1 cup basil + chili off heat.
Tips: 1) Separate: chilled rice broken up; wet rice mushes. 2) Smoky: hottest wok, small batches, rice sits to char. 3) Never soggy: sauce 3 tbsp max, veg frozen, lid off.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
