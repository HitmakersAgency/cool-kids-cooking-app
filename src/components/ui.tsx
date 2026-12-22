import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, PressableProps, ScrollView, StyleProp, StyleSheet, Text, TextProps, TextStyle, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AL_NAME, AnyRecipe, catOf, ICONS, TIERS } from '@/lib/data';
import { alHits, isLocked, useStore } from '@/lib/store';
import { C, F, MINE_BG, shadow, TIER_BG, TIER_INK } from '@/theme';

/* ---------- text ---------- */
export const H1 = (p: TextProps) => <Text {...p} style={[st.h1, p.style]} />;
export const H2 = (p: TextProps) => <Text {...p} style={[st.h2, p.style]} />;
export const H3 = (p: TextProps) => <Text {...p} style={[st.h3, p.style]} />;
export const T = (p: TextProps & { bold?: boolean; mute?: boolean; small?: boolean }) => (
  <Text
    {...p}
    style={[st.body, p.bold && { fontFamily: F.bodyBold }, p.mute && { color: C.mute }, p.small && { fontSize: 14, lineHeight: 20 }, p.style]}
  />
);

/* ---------- layout ---------- */
export function Screen({ children, pad = true, edges }: { children: ReactNode; pad?: boolean; edges?: ('top' | 'bottom')[] }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.paper }} edges={edges ?? ['top']}>
      <ScrollView contentContainerStyle={pad ? { padding: 16, paddingBottom: 40 } : undefined} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export const Card = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => (
  <View style={[st.card, style]}>{children}</View>
);

export const Row = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => (
  <View style={[{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' }, style]}>{children}</View>
);

export function Back({ label = 'Back', color = C.ink }: { label?: string; color?: string }) {
  return (
    <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} hitSlop={10} style={{ minHeight: 44, justifyContent: 'center' }} accessibilityRole="button">
      <Text style={{ fontFamily: F.bodyBold, color, fontSize: 15 }}>← {label}</Text>
    </Pressable>
  );
}

/* ---------- controls ---------- */
type BtnKind = 'red' | 'blue' | 'white' | 'yellow';
const BTN_BG: Record<BtnKind, string> = { red: C.tomato, blue: C.blue, white: C.white, yellow: C.sunny };
const BTN_INK: Record<BtnKind, string> = { red: C.ink, blue: C.white, white: C.ink, yellow: C.ink };

export function Btn({ title, kind = 'red', style, textStyle, ...p }: PressableProps & { title: string; kind?: BtnKind; style?: StyleProp<ViewStyle>; textStyle?: StyleProp<TextStyle> }) {
  return (
    <Pressable
      accessibilityRole="button"
      {...p}
      style={({ pressed }) => [st.btn, { backgroundColor: BTN_BG[kind], opacity: p.disabled ? 0.5 : 1 }, pressed && st.pressed, style]}>
      <Text style={[st.btnText, { color: BTN_INK[kind] }, textStyle]}>{title}</Text>
    </Pressable>
  );
}

export function Chip({ label, on, onPress }: { label: string; on?: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: !!on }} style={[st.chip, on && { backgroundColor: C.blue, borderColor: C.blue }]}>
      <Text style={[st.chipText, on && { color: C.white }]}>{label}</Text>
    </Pressable>
  );
}

export function Chips({ children }: { children: ReactNode }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 4, paddingRight: 16 }} style={{ marginBottom: 6 }}>
      {children}
    </ScrollView>
  );
}

/* ---------- brand bits ---------- */
export function Sticker({ icon, bg = C.white, size = 56 }: { icon: string; bg?: string; size?: number }) {
  return (
    <View style={[st.sticker, { width: size, height: size, backgroundColor: bg }]}>
      <Image source={ICONS[icon] ?? ICONS.hat} style={{ width: size * 0.72, height: size * 0.72 }} contentFit="contain" accessibilityLabel="" accessible={false} />
    </View>
  );
}

export function Badge({ label, bg = C.tomato, ink = C.ink, size = 52 }: { label: string | number; bg?: string; ink?: string; size?: number }) {
  return (
    <View style={[st.badge, { width: size, height: size, backgroundColor: bg }]}>
      <Text style={{ fontFamily: F.head, color: ink, fontSize: size * 0.3 }}>{label}</Text>
    </View>
  );
}

export const tierColors = (r: AnyRecipe) => (r.mine ? { bg: MINE_BG, ink: C.ink } : { bg: TIER_BG[r.ti], ink: TIER_INK[r.ti] });

export function Tag({ label, kind }: { label: string; kind?: 'al' | 'ok' }) {
  const bg = kind === 'al' ? C.tomato : kind === 'ok' ? C.green : 'transparent';
  return (
    <View style={[st.tag, { backgroundColor: bg, borderColor: kind ? bg : C.ink }]}>
      <Text style={{ fontFamily: F.bodyBold, fontSize: 12, color: C.ink }}>{label}</Text>
    </View>
  );
}

export function RecipeRow({ r, extra }: { r: AnyRecipe; extra?: string }) {
  const { s } = useStore();
  const { bg, ink } = tierColors(r);
  const locked = isLocked(s, r);
  const hits = alHits(s, r);
  const cat = r.mine ? undefined : catOf(r.c);
  const cooked = !!s.cooked[r.n];
  return (
    <Pressable onPress={() => router.push(`/recipe/${r.n}`)} style={[st.rrow, cooked && { backgroundColor: '#E3F6E8' }]} accessibilityRole="link">
        <Badge label={r.n} bg={bg} ink={ink} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: F.bodyBold, fontSize: 16, color: C.ink }}>{r.t}</Text>
          <T small mute>
            {r.mine ? 'My recipe' : r.c} · {r.tm} · {r.h}
          </T>
          <Row style={{ gap: 4, marginTop: 2 }}>
            {hits.map((a) => <Tag key={a} label={AL_NAME[a]} kind="al" />)}
            {!r.mine && r.ti === 3 && <Tag label="Cook together" />}
            {cooked && <Tag label="Cooked" kind="ok" />}
            {extra && <Tag label={extra} />}
          </Row>
        </View>
        {locked ? (
          <Text style={{ fontSize: 20 }} accessibilityLabel={`Locked until ${TIERS[(r as { ti: number }).ti].name}`}>🔒</Text>
        ) : cat ? (
          <Sticker icon={cat.icon} bg={cat.col} size={36} />
        ) : null}
    </Pressable>
  );
}

export const st = StyleSheet.create({
  h1: { fontFamily: F.head, fontSize: 34, lineHeight: 36, color: C.ink, marginBottom: 6 },
  h2: { fontFamily: F.head, fontSize: 26, lineHeight: 28, color: C.ink, marginBottom: 6 },
  h3: { fontFamily: F.head, fontSize: 21, lineHeight: 23, color: C.ink, marginBottom: 4 },
  body: { fontFamily: F.body, fontSize: 16, lineHeight: 24, color: C.ink },
  card: { backgroundColor: C.white, borderWidth: 2.5, borderColor: C.ink, borderRadius: 20, padding: 16, marginBottom: 16, ...shadow(4) },
  btn: { minHeight: 50, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 99, borderWidth: 2.5, borderColor: C.ink, alignItems: 'center', justifyContent: 'center', ...shadow(2) },
  btnText: { fontFamily: F.head, fontSize: 20 },
  pressed: { transform: [{ translateX: 1 }, { translateY: 2 }], shadowOffset: { width: 1, height: 1 } },
  chip: { minHeight: 42, paddingHorizontal: 14, borderRadius: 99, borderWidth: 2, borderColor: C.ink, backgroundColor: C.white, justifyContent: 'center' },
  chipText: { fontFamily: F.bodySemi, fontSize: 14, color: C.ink },
  sticker: { borderRadius: 999, borderWidth: 2, borderColor: C.ink, alignItems: 'center', justifyContent: 'center', ...shadow(2) },
  badge: { borderRadius: 999, borderWidth: 3, borderColor: C.white, alignItems: 'center', justifyContent: 'center', outlineColor: C.ink, outlineWidth: 2, outlineStyle: 'solid' },
  tag: { borderWidth: 1.5, borderRadius: 99, paddingHorizontal: 8, paddingVertical: 1 },
  rrow: { flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 10, paddingHorizontal: 4, borderBottomWidth: 2, borderBottomColor: C.soft },
  input: { fontFamily: F.body, fontSize: 16, color: C.ink, borderWidth: 2, borderColor: C.ink, borderRadius: 12, backgroundColor: C.white, paddingHorizontal: 12, paddingVertical: 11, minHeight: 48 },
  label: { fontFamily: F.bodyBold, fontSize: 14, color: C.ink, marginTop: 12, marginBottom: 4 },
});
