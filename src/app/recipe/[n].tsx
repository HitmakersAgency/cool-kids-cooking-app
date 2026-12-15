import { Image } from 'expo-image';
import { Link, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Back, Badge, Btn, Card, H1, H2, Row, T, tierColors } from '@/components/ui';
import { AL_NAME, TIERS } from '@/lib/data';
import { scale } from '@/lib/qty';
import { alHits, getRecipe, isLocked, useStore } from '@/lib/store';
import { C, F } from '@/theme';

const MULTS: [number, string][] = [[0.5, '½'], [1, '×1'], [2, '×2'], [4, '×4']];

function Box({ kind, children }: { kind: 'warn' | 'info'; children: React.ReactNode }) {
  return (
    <View style={{ backgroundColor: kind === 'warn' ? C.warnBg : C.infoBg, borderColor: kind === 'warn' ? C.tomato : C.blue, borderWidth: 2.5, borderRadius: 16, padding: 12, marginBottom: 14 }}>
      {children}
    </View>
  );
}

export default function RecipeScreen() {
  const { n: param } = useLocalSearchParams<{ n: string }>();
  const n = Number(param);
  const { s, set } = useStore();
  const [x, setX] = useState(1);
  const [sure, setSure] = useState(false);
  const r = getRecipe(s, n);

  if (!r) {
    return (
      <SafeAreaView style={{ flex: 1, padding: 16 }}>
        <Back />
        <T>That recipe doesn&apos;t exist yet.</T>
      </SafeAreaView>
    );
  }
  const { bg, ink } = tierColors(r);
  const hits = alHits(s, r);
  const locked = isLocked(s, r);
  const onList = s.list.some((l) => l.n === n);
  const toggleList = () =>
    set((st) => ({ ...st, list: onList ? st.list.filter((l) => l.n !== n) : [...st.list, { n, x }] }));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
      <ScrollView style={{ backgroundColor: C.paper }} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={{ backgroundColor: bg, padding: 16, paddingTop: 4, borderBottomWidth: 3, borderBottomColor: C.ink }}>
          <Back color={ink} />
          <Row>
            <Badge label={n} bg={r.mine ? C.tomato : bg} ink={r.mine ? C.ink : ink} />
            <Pill text={r.mine ? 'My recipe' : r.c} />
            {!r.mine && <Pill text={TIERS[r.ti].name} />}
          </Row>
          <H1 style={{ color: ink, marginTop: 10 }}>{r.t}</H1>
          <T style={{ color: ink }}>{r.k}</T>
        </View>

        <View style={{ padding: 16 }}>
          {r.mine && !!r.photo && <Image source={{ uri: r.photo }} style={{ width: '100%', aspectRatio: 4 / 3, borderRadius: 16, borderWidth: 2.5, borderColor: C.ink, marginBottom: 14 }} accessibilityLabel={`Photo of ${r.t}`} />}
          {hits.length > 0 && (
            <Box kind="warn">
              <T small><T small bold>Heads up:</T> this one has {hits.map((a) => AL_NAME[a].toLowerCase()).join(' and ')}, which your grown-up flagged. Check with them first.</T>
            </Box>
          )}
          {locked && !r.mine && (
            <Box kind="info">
              <T small><T small bold>🔒 {TIERS[r.ti].name} recipe.</T> You can read it now. Cook it with a grown-up, or level up to unlock it.</T>
            </Box>
          )}
          {!r.mine && r.ti === 3 && (
            <Box kind="info">
              <T small><T small bold>Grown-Ups&apos; Kitchen.</T> Your grown-up cooks, you&apos;re on the crew. Your job is at the bottom.</T>
            </Box>
          )}

          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 14 }}>
            {[[r.s, 'makes'], [r.tm, 'time'], [r.h, 'heat']].map(([a, b]) => (
              <View key={b} style={{ flex: 1, borderWidth: 2, borderColor: C.ink, borderRadius: 14, padding: 8, alignItems: 'center', backgroundColor: C.white }}>
                <Text style={{ fontFamily: F.bodyBold, fontSize: 14, color: C.ink, textAlign: 'center' }}>{a}</Text>
                <T small mute>{b}</T>
              </View>
            ))}
          </View>

          <Row style={{ justifyContent: 'space-between' }}>
            <H2 style={{ marginBottom: 0 }}>You need</H2>
            {!r.mine && (
              <View style={{ flexDirection: 'row', borderWidth: 2, borderColor: C.ink, borderRadius: 99, overflow: 'hidden' }} accessibilityLabel="Scale recipe">
                {MULTS.map(([v, l]) => (
                  <Pressable key={v} onPress={() => setX(v)} accessibilityRole="button" accessibilityState={{ selected: x === v }} style={{ minWidth: 44, minHeight: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: x === v ? C.blue : C.white }}>
                    <Text style={{ fontFamily: F.bodyBold, color: x === v ? C.white : C.ink }}>{l}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </Row>
          {r.g.map((g, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10, paddingVertical: 6, borderBottomWidth: 1.5, borderBottomColor: C.soft, borderStyle: 'dashed' }}>
              <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: C.sunny, borderWidth: 2, borderColor: C.ink, marginTop: 7 }} />
              <T style={{ flex: 1 }}>{scale(g, x)}</T>
            </View>
          ))}

          <H2 style={{ marginTop: 18 }}>Do it</H2>
          {r.d.map((d, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10, marginBottom: 8 }}>
              <Text style={{ fontFamily: F.head, fontSize: 20, color: C.tomatoText, width: 24 }}>{i + 1}</Text>
              <T style={{ flex: 1 }}>{d}</T>
            </View>
          ))}

          {!!r.p && (
            <View style={{ backgroundColor: C.sunny, borderWidth: 2, borderColor: C.ink, borderTopLeftRadius: 4, borderTopRightRadius: 18, borderBottomLeftRadius: 18, borderBottomRightRadius: 4, padding: 14, marginVertical: 14, transform: [{ rotate: '-1deg' }] }}>
              <Text style={{ fontFamily: F.hand, fontSize: 22, lineHeight: 27, color: C.ink }}>Pro tip: {r.p}</Text>
            </View>
          )}
          {!r.mine &&
            r.fx.map((f, i) => (
              <View key={i} style={{ backgroundColor: C.sky, borderWidth: 2, borderColor: C.ink, borderRadius: 16, padding: 12, marginBottom: 10 }}>
                <Text style={{ fontFamily: F.head, fontSize: 18, color: C.ink }}>Did you know?</Text>
                <T small>{f}</T>
              </View>
            ))}
          {!r.mine && !!r.gu && <T small mute style={{ marginTop: 10 }}><T small bold>Grown-Up Corner:</T> {r.gu}</T>}
          {!r.mine && !!r.kj && <T small mute style={{ marginTop: 10 }}><T small bold>Kid&apos;s Job:</T> {r.kj}</T>}

          {r.mine && (
            <Card style={{ marginTop: 16 }}>
              <T bold>Family cookbook</T>
              <T small mute style={{ marginVertical: 6 }}>
                {r.share === 'approved' ? "Your grown-up approved it. It's in the family cookbook." : r.share === 'pending' ? 'Waiting for your grown-up to approve it.' : 'Only you can see this recipe. Want the family to see it?'}
              </T>
              <Row>
                {r.share === 'none' && (
                  <Btn kind="yellow" title="Ask to share with family" onPress={() => set((st) => ({ ...st, mine: st.mine.map((m) => (m.n === n ? { ...m, share: 'pending' } : m)) }))} />
                )}
                <Btn
                  kind="white"
                  title={sure ? 'Tap again to delete' : 'Delete'}
                  onPress={() => {
                    if (!sure) return setSure(true);
                    set((st) => ({ ...st, mine: st.mine.filter((m) => m.n !== n), list: st.list.filter((l) => l.n !== n) }));
                    router.back();
                  }}
                />
              </Row>
            </Card>
          )}
        </View>
      </ScrollView>
      <SafeAreaView edges={['bottom']} style={{ flexDirection: 'row', gap: 10, padding: 12, backgroundColor: C.paper, borderTopWidth: 2, borderTopColor: C.soft }}>
        <Btn kind="white" title={onList ? 'On list ✓' : 'Add to list'} style={{ flex: 1 }} onPress={toggleList} />
        <Link href={`/cook/${n}`} asChild>
          <Btn title="Cook-along" style={{ flex: 1 }} />
        </Link>
      </SafeAreaView>
    </SafeAreaView>
  );
}

function Pill({ text }: { text: string }) {
  return (
    <View style={{ backgroundColor: C.white, borderColor: C.ink, borderWidth: 2, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 3 }}>
      <Text style={{ fontFamily: F.bodyBold, fontSize: 13, color: C.ink }}>{text}</Text>
    </View>
  );
}
