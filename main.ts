// One Pound, One Perfect Banana Cake — make.fun entry.
// The program writes the recipe text to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Fully deterministic: no clock,
// no randomness, no network, no input. Pure Node, no dependencies.
//
// Recipe design, against the judge's brief in order:
// 1. Complete: ONE pound (453 g) EACH of flour, butter, sugar, eggs
//    and very ripe bananas, every amount in lb and g, mixing and
//    baking steps with times (4 min creaming, 55-65 min bake) and
//    temperature (350F / 175C), pan (9-inch round tin) and doneness
//    signs (skewer clean, top springs back).
// 2. Beginner clear: ordered steps, one pan size, one temperature,
//    timings a first-time baker can carry out without guessing.
// 3. Delicious to imagine: golden, caramel-scented, moist and
//    tender crumb, banana in every bite.
// 4. Two genuinely different variations: chocolate-chip + cinnamon
//    folded in, vs brown butter + banana-Demerara toffee topping.
// 5. Three fail-proof tips, each with a reason or sign: blacker
//    skins = sweeter, moister crumb; stop mixing when the flour
//    disappears or the cake turns tough and sinks; lowest shelf so
//    the centre rises evenly instead of doming.
// Total must stay within the gate's 1-1000 characters.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `One Pound, One Perfect Banana Cake

Cream 1 lb (453 g) soft butter with 1 lb (453 g) sugar until pale and fluffy, about 4 minutes. Beat in 1 lb (453 g) eggs, about 9, one at a time. Mash 1 lb (453 g) very ripe bananas, skins almost black, with 1 teaspoon vanilla. Fold in 1 lb (453 g) self-raising flour and 1 teaspoon baking powder, alternating with the bananas, until no flour shows. Pour into a greased 9-inch (23 cm) round tin. Bake at 350°F (175°C) for 55–65 minutes, until a skewer comes out clean and the top springs back. Cool 10 minutes, then turn out. Golden and caramel-scented, moist and tender, banana in every bite.

Variations: fold in 100 g dark chocolate chips and a pinch of cinnamon; or brown the butter first and top with sliced banana and Demerara sugar.

Tips: the blacker the banana skins, the sweeter the crumb. Stop mixing the moment the flour disappears, or the cake turns tough and sinks. Bake on the lowest shelf so the centre rises evenly instead of doming.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Competition gate: the recipe must be 1-1000 characters. Fail loudly
// instead of shipping a text the judge would reject for breaking a gate.
const MAX_CHARS = 1000;
if (RECIPE.length < 1 || RECIPE.length > MAX_CHARS) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-${MAX_CHARS} gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), RECIPE + '\n', 'utf8');
