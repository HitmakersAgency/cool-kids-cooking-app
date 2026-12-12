import { RECIPES, Recipe } from './data';

export const FRIDGE: [string, string[]][] = [
  ['Fruit', ['apple', 'banana', 'berries', 'lemon', 'lime', 'orange', 'grapes', 'avocado', 'pineapple', 'mango']],
  ['Veggies', ['tomato', 'cucumber', 'carrot', 'celery', 'lettuce', 'spinach', 'onion', 'garlic', 'potato', 'bell pepper', 'broccoli', 'corn', 'mushroom', 'zucchini', 'green onion']],
  ['Dairy and eggs', ['milk', 'butter', 'cheese', 'cream cheese', 'yogurt', 'egg', 'cream', 'sour cream']],
  ['Bread and grains', ['bread', 'tortilla', 'pasta', 'rice', 'oats', 'cereal', 'granola', 'crackers', 'flour', 'english muffin', 'bagel', 'noodles']],
  ['Meat and protein', ['chicken', 'ground beef', 'ham', 'turkey', 'bacon', 'sausage', 'hot dog', 'fish', 'shrimp', 'tofu', 'beans', 'peanut butter']],
  ['Pantry', ['sugar', 'brown sugar', 'honey', 'maple syrup', 'chocolate chips', 'cocoa', 'vanilla', 'baking powder', 'baking soda', 'soy sauce', 'ketchup', 'mayo', 'mustard', 'jam', 'salsa', 'tomato sauce', 'broth', 'cinnamon', 'sprinkles']],
];

const ALIAS: Record<string, string> = {
  berries: 'berr|strawberr|blueberr|raspberr', egg: '\\beggs?\\b', cheese: 'cheese|cheddar|mozzarella|parmesan',
  pasta: 'pasta|spaghetti|macaroni|penne|rigatoni|fettuccine|linguine', noodles: 'noodle|ramen|udon',
  beans: '\\bbeans?\\b|chickpea', fish: 'fish|salmon|tuna|cod', crackers: 'cracker', grapes: 'grape',
  oats: '\\boats\\b|oatmeal', tomato: 'tomato(?! sauce| paste)', apple: '\\bapples?\\b', onion: '(?<!green )onion',
  cream: '(?<!sour |cheese |ice )\\bcream\\b(?! cheese)', butter: '(?<!peanut |sunflower )butter(?!milk)',
  milk: '(?<!butter)milk', 'bell pepper': 'bell pepper|red pepper|green pepper', 'green onion': 'green onion|scallion',
  sugar: '(?<!brown |powdered )sugar',
};
const STAPLE = /^(a )?(pinch |dash |splash )?(of )?(salt|pepper|black pepper|salt and pepper|water|ice|oil|olive oil|neutral oil|vegetable oil|cooking spray)\b|optional/i;
const RX: Record<string, RegExp> = {};
FRIDGE.forEach(([, items]) => items.forEach((k) => (RX[k] = new RegExp(ALIAS[k] ?? k.replace(/s$/, ''), 'i'))));

export type FridgeHit = { r: Recipe; miss: string[]; hit: number };

/** Recipes you can make with what's ticked: nothing missing, or just one thing. */
export function fridgeMatch(have: string[], allowed: (r: Recipe) => boolean): FridgeHit[] {
  if (!have.length) return [];
  const out: FridgeHit[] = [];
  for (const r of RECIPES) {
    if (!allowed(r)) continue;
    const miss: string[] = [];
    let hit = 0;
    for (const g of r.g) {
      if (STAPLE.test(g.trim())) continue;
      if (have.some((k) => RX[k]?.test(g))) hit++;
      else miss.push(g);
    }
    if (hit && miss.length <= 1) out.push({ r, miss, hit });
  }
  return out.sort((a, b) => a.miss.length - b.miss.length || b.hit - a.hit);
}
