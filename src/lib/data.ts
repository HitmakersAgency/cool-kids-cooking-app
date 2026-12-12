import book from '@/data/book.json';

export type Allergen = 'nuts' | 'dairy' | 'gluten' | 'egg';
export type Recipe = {
  n: number; t: string; ti: number; c: string; s: string; tm: string; m: number; h: string;
  k: string; g: string[]; d: string[]; p: string; gu: string; kj: string; al: Allergen[]; fx: string[];
};
export type MyRecipe = {
  n: number; t: string; k: string; s: string; tm: string; h: string; g: string[]; d: string[]; p: string;
  share: 'none' | 'pending' | 'approved'; photo: string;
};
export type AnyRecipe = (Recipe & { mine?: false }) | (MyRecipe & { mine: true });
export type Tier = { name: string; intro: string; start: number; end: number; grad: number | null };
export type Skill = {
  n: number; title: string; need: string; icon: string; hook: string; why: string;
  steps: string[]; yes: string[]; no: string[]; pro: string; grown: string;
};
export type Cat = { name: string; icon: string; col: string };

export const TIERS = book.tiers as Tier[];
export const CATS = book.cats as Cat[];
export const RECIPES = book.recipes as Recipe[];
export const SCHOOL = book.school as { intro: string; skills: Skill[] };

export const AL_NAME: Record<Allergen, string> = { nuts: 'Nuts', dairy: 'Dairy', gluten: 'Gluten', egg: 'Egg' };
export const SWEET = new Set(['Sweet Stuff', "Baker's Dozen", 'Drinks and Shakes']);
export const DINNER = new Set(['Dinner Hero', 'Noodle Night', 'Soups and Bowls', 'Pizza Party', 'World Tour']);
export const GROWNUPS_TIER = 3;
/** Recipes a kid must cook at their level (plus the graduation recipe) before asking for sign-off. */
export const NEED_TO_LEVEL = 3;

export const catOf = (name: string) => CATS.find((c) => c.name === name);
export const maxForLevel = (level: number) => TIERS[Math.min(level, 2)].end;

export const ICONS: Record<string, number> = {
  egg: require('@/assets/icons/egg.png'),
  apple: require('@/assets/icons/apple.png'),
  sandwich: require('@/assets/icons/sandwich.png'),
  noodle: require('@/assets/icons/noodle.png'),
  pot: require('@/assets/icons/pot.png'),
  pizza: require('@/assets/icons/pizza.png'),
  drumstick: require('@/assets/icons/drumstick.png'),
  carrot: require('@/assets/icons/carrot.png'),
  muffin: require('@/assets/icons/muffin.png'),
  cone: require('@/assets/icons/cone.png'),
  cup: require('@/assets/icons/cup.png'),
  dumpling: require('@/assets/icons/dumpling.png'),
  whisk: require('@/assets/icons/whisk.png'),
  hat: require('@/assets/icons/hat.png'),
  spoon: require('@/assets/icons/spoon.png'),
  flame: require('@/assets/icons/flame.png'),
};
