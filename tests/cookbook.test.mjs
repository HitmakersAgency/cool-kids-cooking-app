// Checks all 300 recipes: nothing missing, levels in order, and allergy warnings where they belong.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const book = JSON.parse(readFileSync(new URL('../src/data/book.json', import.meta.url), 'utf8'));
const { recipes, tiers, cats, school } = book;

test('has 300 recipes, numbered 1 to 300, and 22 Kitchen School skills', () => {
  assert.deepEqual(recipes.map((r) => r.n), Array.from({ length: 300 }, (_, i) => i + 1));
  assert.equal(school.skills.length, 22);
});

test('every recipe has a title, ingredients, steps, a category and a real cooking time', () => {
  const known = new Set(cats.map((c) => c.name));
  for (const r of recipes) {
    const who = `#${r.n} ${r.t}`;
    assert.ok(r.t && r.g.length && r.d.length, `${who}: something is empty`);
    assert.ok(known.has(r.c), `${who}: unknown category ${r.c}`);
    assert.ok(r.m > 0, `${who}: no cooking time`);
  }
});

test('every recipe sits in the level its number belongs to', () => {
  for (const r of recipes) {
    const t = tiers[r.ti];
    assert.ok(r.n >= t.start && r.n <= t.end, `#${r.n} ${r.t} is marked ${t.name}`);
  }
});

// Safety. If an ingredient plainly contains an allergen, the recipe must carry that warning.
// This catches the obvious misses only. It can't replace a person reading labels.
const CONTAINS = {
  nuts: /\b(peanut|almond|walnut|pecan|cashew|pistachio|hazelnut|nuts?)/i,
  dairy: /\b(milk|butter|cheese|cream|yogurt|cheddar|mozzarella|parmesan|ricotta|feta)\b/i,
  gluten: /\b(flour|bread|pasta|spaghetti|macaroni|crackers?|buns?|bagels?|panko|breadcrumbs|ramen|soy sauce)\b/i,
  egg: /\beggs?\b/i,
};
const LOOKALIKES = {
  nuts: /nutmeg|butternut|coconut/gi,
  dairy: /(peanut|sunflower|almond|nut|apple|cocoa) butter|(coconut|oat|almond|soy) milk|coconut cream|cream of tartar|butter lettuce/gi,
  gluten: /(corn|almond|rice) ?flour/gi,
  egg: /eggplant/gi,
};
test('every obvious allergen has its warning', () => {
  const missed = [];
  for (const r of recipes)
    for (const [allergen, pattern] of Object.entries(CONTAINS))
      for (const line of r.g)
        if (!r.al.includes(allergen) && pattern.test(line.replace(LOOKALIKES[allergen], '')))
          missed.push(`#${r.n} ${r.t}: "${line}" has no ${allergen} warning`);
  assert.deepEqual(missed, []);
});
