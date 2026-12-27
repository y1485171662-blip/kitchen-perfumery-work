// Kitchen Perfumery: an inspired-by Black Opium recipe, from the pantry.
// A home scent study, not the original fragrance and not for skin use
// until patch-tested; keep away from flames and children.

const entry = `MIDNIGHT PANTRY — inspired by Black Opium

Coffee-dark warmth, white flowers, vanilla underneath.

For a 10 ml roller:
- 6 ml jojoba oil
- 12 drops coffee absolute or coffee-infused oil
- 8 drops oil-soluble vanilla, diluted
- 4 drops jasmine absolute, diluted
- 3 drops orange blossom absolute, diluted
- 2 drops pink pepper oil
- 2 drops cedarwood oil
- 1 drop patchouli oil

Method:
1. Add darkest first: patchouli, cedar, coffee, vanilla.
2. Add jasmine and orange blossom; pink pepper last, for sparkle.
3. Top with jojoba, cap, roll between your palms for a minute.
4. Rest 48 hours somewhere dark. Sniff: coffee first, flowers in the
   middle, vanilla-wood at the end. Too sweet? One more drop of cedar.
   Too flat? One more of pink pepper. Change one thing, write it down.

Patch-test before wearing; spice can irritate. A kitchen homage, not a
copy — tune it until midnight smells like your own house.`;

if (entry.length > 1000) {
  throw new Error(`entry too long: ${entry.length} characters`);
}

console.log(entry);
