import { View } from 'react-native';

import { Back, Chip, H1, H2, H3, RecipeRow, Row, Screen, T } from '@/components/ui';
import { maxForLevel } from '@/lib/data';
import { FRIDGE, fridgeMatch } from '@/lib/fridge';
import { isHidden, useStore } from '@/lib/store';

export default function Fridge() {
  const { s, set } = useStore();
  const have = Object.keys(s.fridge).filter((k) => s.fridge[k]);
  const hits = fridgeMatch(have, (r) => r.n <= maxForLevel(s.level) && !isHidden(s, r));
  const now = hits.filter((h) => !h.miss.length);
  const one = hits.filter((h) => h.miss.length === 1);
  return (
    <Screen>
      <Back label="Home" />
      <H1>What&apos;s in the fridge?</H1>
      <T small mute>Tick what you&apos;ve got. Salt, pepper, oil and water are always on us.</T>
      {FRIDGE.map(([g, items]) => (
        <View key={g} style={{ marginTop: 14 }}>
          <H3>{g}</H3>
          <Row>
            {items.map((k) => (
              <Chip key={k} label={k} on={!!s.fridge[k]} onPress={() => set((x) => ({ ...x, fridge: { ...x.fridge, [k]: !x.fridge[k] } }))} />
            ))}
          </Row>
        </View>
      ))}
      <Row style={{ justifyContent: 'space-between', marginTop: 22 }}>
        <H2 style={{ marginBottom: 0 }}>Make it now</H2>
        <T small mute>{now.length}</T>
      </Row>
      {now.length ? now.slice(0, 30).map((h) => <RecipeRow key={h.r.n} r={{ ...h.r, mine: false }} />) : <T mute style={{ padding: 16, textAlign: 'center' }}>Tick a few more things.</T>}
      <Row style={{ justifyContent: 'space-between', marginTop: 22 }}>
        <H2 style={{ marginBottom: 0 }}>Just one thing missing</H2>
        <T small mute>{one.length}</T>
      </Row>
      {one.length ? one.slice(0, 30).map((h) => <RecipeRow key={h.r.n} r={{ ...h.r, mine: false }} extra={`Need: ${h.miss[0]}`} />) : <T mute style={{ padding: 16, textAlign: 'center' }}>Nothing yet.</T>}
    </Screen>
  );
}
