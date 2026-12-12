import * as Haptics from 'expo-haptics';
import { Link } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Platform, Text, View } from 'react-native';

import { Back, Btn, Chip, Chips, H1, Screen, Sticker, T } from '@/components/ui';
import { catOf, DINNER, maxForLevel, Recipe, RECIPES, SWEET, TIERS } from '@/lib/data';
import { isHidden, useStore } from '@/lib/store';
import { C, F, shadow } from '@/theme';

const FILTERS: [string, string][] = [['', 'Anything'], ['nh', 'No heat'], ['30', 'Under 30 min'], ['sweet', 'Sweet'], ['dinner', 'Dinner'], ['team', 'With my grown-up']];

export default function Spin() {
  const { s } = useStore();
  const [f, setF] = useState('');
  const [cur, setCur] = useState<Recipe | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const [empty, setEmpty] = useState(false);
  const iv = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (iv.current) clearInterval(iv.current); }, []);

  const pool = () =>
    RECIPES.filter((r) => {
      if (s.cooked[r.n] || isHidden(s, r)) return false;
      if (f === 'team') return r.ti === 3;
      if (r.n > maxForLevel(s.level)) return false;
      if (f === 'nh') return r.h === 'No heat';
      if (f === '30') return r.m < 30;
      if (f === 'sweet') return SWEET.has(r.c);
      if (f === 'dinner') return DINNER.has(r.c);
      return true;
    });

  const spin = async () => {
    const P = pool();
    setEmpty(!P.length);
    if (!P.length) return setCur(null);
    const pick = () => P[Math.floor(Math.random() * P.length)];
    if (await AccessibilityInfo.isReduceMotionEnabled()) return setCur(pick());
    let k = 0;
    if (iv.current) clearInterval(iv.current);
    iv.current = setInterval(() => {
      setFlash(pick().t);
      if (++k > 12) {
        clearInterval(iv.current!);
        setFlash(null);
        setCur(pick());
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
      }
    }, 70);
  };
  const cat = cur ? catOf(cur.c) : undefined;

  return (
    <Screen>
      <Back label="Home" />
      <H1>Random recipe</H1>
      <T small mute style={{ marginBottom: 8 }}>Only {TIERS[s.level].name}-level recipes or easier that you haven&apos;t cooked yet.</T>
      <Chips>
        {FILTERS.map(([k, l]) => (
          <Chip key={k} label={l} on={f === k} onPress={() => { setF(k); setCur(null); setEmpty(false); }} />
        ))}
      </Chips>
      <View style={{ backgroundColor: C.white, borderWidth: 3, borderColor: C.ink, borderRadius: 24, padding: 20, minHeight: 250, alignItems: 'center', justifyContent: 'center', gap: 8, marginVertical: 12, ...shadow(5) }} accessibilityLiveRegion="polite">
        {flash ? (
          <Text style={{ fontFamily: F.head, fontSize: 30, color: C.ink, textAlign: 'center' }}>{flash}</Text>
        ) : cur ? (
          <>
            <Sticker icon={cat?.icon ?? 'hat'} bg={cat?.col} size={84} />
            <T small mute>#{cur.n} · {cur.c} · {cur.tm}</T>
            <Text style={{ fontFamily: F.head, fontSize: 30, color: C.ink, textAlign: 'center' }}>{cur.t}</Text>
            <T style={{ textAlign: 'center' }}>{cur.k}</T>
          </>
        ) : (
          <>
            <Sticker icon="cone" bg={C.sunny} size={84} />
            <Text style={{ fontFamily: F.head, fontSize: 30, color: C.ink }}>{empty ? 'All cooked!' : 'Ready?'}</Text>
            <T small mute style={{ textAlign: 'center' }}>{empty ? "You've cooked every recipe with that filter. Legend." : 'Tap spin and let the book pick.'}</T>
          </>
        )}
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Btn kind="yellow" title={cur ? 'Spin again' : 'Spin!'} style={{ flex: 1 }} onPress={spin} />
        {cur && (
          <Link href={`/recipe/${cur.n}`} asChild>
            <Btn title="Cook it" style={{ flex: 1 }} />
          </Link>
        )}
      </View>
    </Screen>
  );
}
