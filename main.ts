// Kitchen Perfumery: An Inspired-by Black Opium Recipe (Node 22, standard library only).
// Writes entry text to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Midnight Roast, 10g concentrate: black coffee absolute 3.0g, vanilla absolute 2.6g, patchouli 1.2g, cedarwood 1.0g, jasmine absolute 0.8g, orange blossom 0.6g, pear accord 0.5g, pink pepper 0.3g. Warm the patchouli and cedar in a glass vial, stir in coffee, then vanilla until it turns dark and syrupy; add jasmine, orange blossom, pear and pink pepper last so the top stays bright. Rest 48 hours, shake daily, then dilute 2g in 8g perfumer's alcohol. Macerate 2 weeks in the dark, cure 1 more week before wearing. Patch-test diluted on the inner elbow for 24 hours; do not use undiluted, on broken skin, or near eyes. The coffee stays bitter against the vanilla: deep gourmand, never a sweet latte.";

if (line.length < 1 || line.length > 1000) {
  throw new Error(`entry must be 1 to 1000 characters (got ${line.length})`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`${line.length}/1000 characters`);
console.log(line);
