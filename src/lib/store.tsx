import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';

import { Allergen, AnyRecipe, maxForLevel, MyRecipe, Recipe, RECIPES } from './data';
import { scale } from './qty';

export type Contact = { id: string; name: string; how: 'text' | 'email'; addr: string };
export type ListEntry = { n: number; x: number };

export type State = {
  version: 1;
  name: string;
  level: number; // 0 Rookie, 1 Pro, 2 Legend
  cooked: Record<string, number>;
  list: ListEntry[];
  have: Record<string, boolean>; // kid ticked "already at home"
  got: Record<string, boolean>; // grown-up ticked "in the cart"
  contacts: Contact[];
  al: Record<Allergen, boolean>;
  alMode: 'flag' | 'hide';
  mine: MyRecipe[];
  signoff: number | null; // level waiting for grown-up approval
  fridge: Record<string, boolean>;
  pin: string | null; // grown-up PIN, set on first unlock
};

const KEY = 'ckgc-state-v1';

export const fresh = (): State => ({
  version: 1, name: '', level: 0, cooked: {}, list: [], have: {}, got: {}, contacts: [],
  al: { nuts: false, dairy: false, gluten: false, egg: false }, alMode: 'flag', mine: [], signoff: null,
  fridge: {}, pin: null,
});

type Ctx = {
  s: State;
  ready: boolean;
  set: (fn: (s: State) => State) => void;
};
const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(fresh);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.version === 1) setS({ ...fresh(), ...parsed });
        }
      })
      .catch(() => {})
      .finally(() => {
        loaded.current = true;
        setReady(true);
      });
  }, []);

  useEffect(() => {
    if (loaded.current) AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {});
  }, [s]);

  return <StoreCtx.Provider value={{ s, ready, set: setS }}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('useStore outside StoreProvider');
  return c;
}

/* ---------- selectors ---------- */
export const getRecipe = (s: State, n: number): AnyRecipe | undefined => {
  if (n > 300) {
    const m = s.mine.find((x) => x.n === n);
    return m ? { ...m, mine: true } : undefined;
  }
  const r = RECIPES[n - 1];
  return r ? { ...r, mine: false } : undefined;
};
export const alHits = (s: State, r: AnyRecipe) => (r.mine ? [] : r.al.filter((a) => s.al[a]));
export const isHidden = (s: State, r: Recipe) => s.alMode === 'hide' && r.al.some((a) => s.al[a]);
export const isLocked = (s: State, r: AnyRecipe) => !r.mine && r.ti < 3 && r.n > maxForLevel(s.level);

export type ListItem = { id: string; n: number; txt: string };
export function listItems(s: State): ListItem[] {
  const out: ListItem[] = [];
  for (const l of s.list) {
    const r = getRecipe(s, l.n);
    if (!r) continue;
    r.g.forEach((g, i) => out.push({ id: `${l.n}-${i}`, n: l.n, txt: scale(g, l.x) }));
  }
  return out;
}

export function listMessage(s: State, to: Contact | undefined, when: string) {
  const items = listItems(s).filter((i) => !s.have[i.id]);
  const names = s.list.map((l) => getRecipe(s, l.n)?.t).filter(Boolean);
  return (
    `Hi ${to?.name ?? ''}! Can you get these so I can cook ${when}?\n\n` +
    `For ${names.join(' and ')}:\n` +
    items.map((i) => `• ${i.txt}`).join('\n') +
    `\n\nThanks! ${s.name}\n(From my Cool Kids Guide to Cooking app)`
  );
}
