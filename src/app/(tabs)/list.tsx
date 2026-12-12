import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Btn, H1, H3, Row, Screen, T } from '@/components/ui';
import { getRecipe, listItems, useStore } from '@/lib/store';
import Checkbox from '@/components/checkbox';
import { C, F } from '@/theme';

export default function List() {
  const { s, set } = useStore();
  if (!s.list.length) {
    return (
      <Screen>
        <H1>Shopping list</H1>
        <T mute style={{ textAlign: 'center', padding: 24 }}>Nothing here yet. Open any recipe and tap Add to list.</T>
        <Link href="/spin" asChild><Btn title="Find a recipe" /></Link>
      </Screen>
    );
  }
  const items = listItems(s);
  const need = items.filter((i) => !s.have[i.id]);
  const inCart = need.filter((i) => s.got[i.id]).length;

  return (
    <Screen>
      <H1>Shopping list</H1>
      <T small mute>Tick what you already have at home. Everything else goes to your grown-up.</T>
      {inCart > 0 && (
        <View style={{ backgroundColor: C.sky, borderWidth: 2, borderColor: C.ink, borderRadius: 16, padding: 12, marginTop: 12 }}>
          <Text style={{ fontFamily: F.head, fontSize: 18, color: C.ink }}>{inCart} of {need.length} in the cart</Text>
          <T small>Your grown-up is checking things off at the store.</T>
        </View>
      )}
      {s.list.map((l) => {
        const r = getRecipe(s, l.n);
        if (!r) return null;
        return (
          <View key={l.n} style={{ marginTop: 16 }}>
            <Row style={{ justifyContent: 'space-between', flexWrap: 'nowrap' }}>
              <Link href={`/recipe/${l.n}`} style={{ flex: 1 }}><H3 style={{ textDecorationLine: 'underline' }}>#{l.n} {r.t}</H3></Link>
              <Pressable onPress={() => set((x) => ({ ...x, list: x.list.filter((e) => e.n !== l.n) }))} accessibilityRole="button" accessibilityLabel={`Remove ${r.t}`} style={{ borderWidth: 2, borderColor: C.ink, borderRadius: 99, paddingHorizontal: 12, minHeight: 40, justifyContent: 'center' }}>
                <T small bold>Remove</T>
              </Pressable>
            </Row>
            {l.x !== 1 && <T small mute>Scaled ×{l.x}</T>}
            {items.filter((i) => i.n === l.n).map((i) => (
              <Checkbox
                key={i.id}
                checked={!!s.have[i.id]}
                onChange={(v) => set((x) => ({ ...x, have: { ...x.have, [i.id]: v } }))}
                label={i.txt}
                strike
                badge={s.got[i.id] && !s.have[i.id] ? 'In the cart' : undefined}
              />
            ))}
          </View>
        );
      })}
      <Link href="/send" asChild>
        <Btn kind="blue" title={`Send to my grown-up (${need.length})`} disabled={!need.length} style={{ marginTop: 20 }} />
      </Link>
    </Screen>
  );
}
