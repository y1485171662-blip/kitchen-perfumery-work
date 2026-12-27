import { mkdirSync, writeFileSync } from "node:fs";

const entry = `NOIR DE CUISINE — inspired by Black.

Some kitchens smell of dinner. Ours smells of midnight.

It opens with cracked black pepper and lemon rind kissed by flame — bright, sharp, a little dangerous. Then the heart: black tea steam, smoked sea salt, and the warm mineral breath of cast iron that has cooked a thousand suppers and kept every secret.

The dry-down is pure after-hours: vanilla bean split over embers, a whisper of clove, and the soft ash of a candle burned to its last brave inch.

Wear it when the recipe says "season to taste" and you intend to taste like trouble.

Black is not a color. Black is a temperature — the precise degree where butter browns, sugar turns to amber, and nobody at the table dares look away.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`entry bytes: ${Buffer.byteLength(entry, "utf8")}`);
