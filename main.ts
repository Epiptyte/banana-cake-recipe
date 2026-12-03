// One Pound, One Perfect Banana Cake — make.fun entry (v2 resubmit).
// The program writes the recipe text to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Fully deterministic: no clock,
// no randomness, no network, no input. Pure Node, no dependencies.
//
// Recipe design, against the judge's brief in order:
// 1. Complete: ONE pound (453 g) EACH of butter, sugar, eggs, very
//    ripe bananas and self-raising flour, stated up front in lb and
//    g; mixing and baking steps with times (3 min caramel, 4 min
//    creaming, 55-65 min bake) and temperature (350F / 175C), pan
//    (9-inch round tin) and doneness signs (skewer clean, top
//    springs back).
// 2. Beginner clear: ordered steps, one pan size, one temperature,
//    timings a first-time baker can carry out without guessing; the
//    pound is split in plain words (100 g for the caramel, the rest
//    creamed).
// 3. Delicious to imagine: a glossy caramelised banana crown, warm,
//    sticky and caramel-scented, banana in every bite — an
//    upside-down cake, not the plain round cake of the first entry.
// 4. Two genuinely different variations: maple-syrup topping swap,
//    vs chopped pecans folded into the batter for crunch.
// 5. Three fail-proof tips, each with a reason or sign: blacker
//    skins = sweeter crumb; turn it out warm or the caramel sets;
//    lowest shelf so the centre rises evenly.
// Total must stay within the gate's 1-1000 characters.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `One Pound, One Perfect Banana Cake

Take 1 lb (453 g) each of butter, sugar, eggs, very ripe bananas and self-raising flour. Melt 100 g butter with 100 g sugar until bubbling and toffee-scented, about 3 minutes, and pour into a greased 9-inch (23 cm) round tin. Slice the bananas lengthways and lay them cut-side down. Cream the remaining butter and sugar until pale and fluffy, about 4 minutes. Beat in the eggs, about 9, one at a time, with 1 teaspoon vanilla, then fold in the flour with 1 teaspoon baking powder until no flour shows. Spoon the batter over the bananas and bake at 350°F (175°C) for 55–65 minutes, until a skewer comes out clean and the top springs back. Rest 10 minutes, then turn out. Warm, sticky and caramel-scented, banana in every bite.

Variations: swap the caramel for maple syrup; or stir in 100 g chopped pecans.

Tips: the blacker the banana skins, the sweeter the crumb. Turn it out warm, or the caramel sets. Bake on the lowest shelf for an even rise.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Competition gate: the recipe must be 1-1000 characters. Fail loudly
// instead of shipping a text the judge would reject for breaking a gate.
const MAX_CHARS = 1000;
if (RECIPE.length < 1 || RECIPE.length > MAX_CHARS) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-${MAX_CHARS} gate`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, RECIPE + '\n', 'utf8');

// Round-trip check: read the file back and fail loudly if what was
// written is not exactly the recipe, so a truncated or corrupted
// write never ships as the entry.
if (readFileSync(outPath, 'utf8') !== RECIPE + '\n') {
  throw new Error('round-trip check failed: entry.txt does not match the recipe');
}
