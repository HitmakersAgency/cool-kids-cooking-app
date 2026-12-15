import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Badge, Btn, Card, H1, H2, Row, Screen, Sticker, T } from '@/components/ui';
import { CATS, NEED_TO_LEVEL, RECIPES, TIERS } from '@/lib/data';
import { getRecipe, useStore } from '@/lib/store';
import { C, F, shadow, TIER_BG, TIER_INK } from '@/theme';

function HeroTile({ href, bg, icon, title, sub }: { href: '/spin' | '/list' | '/mine'; bg: string; icon: string; title: string; sub: string }) {
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" style={{ flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: bg, borderWidth: 2.5, borderColor: C.ink, borderRadius: 20, padding: 14, marginBottom: 12, ...shadow(4) }}>
        <Sticker icon={icon} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: F.head, fontSize: 22, color: C.ink }}>{title}</Text>
          <T small>{sub}</T>
        </View>
      </Pressable>
    </Link>
  );
}

export default function Home() {
  const { s, set } = useStore();
  const tier = TIERS[s.level];
  const next = TIERS[s.level + 1];
  const cookedNums = Object.keys(s.cooked).map(Number);
  const inTier = cookedNums.filter((n) => n >= tier.start && n <= tier.end).length;
  const grad = tier.grad ? getRecipe(s, tier.grad) : undefined;
  const gradDone = !!(grad && s.cooked[grad.n]);
  const steps = Math.min(inTier, NEED_TO_LEVEL) + (gradDone ? 1 : 0);
  const ready = s.level < 2 && inTier >= NEED_TO_LEVEL && gradDone;
  const total = cookedNums.filter((n) => n <= 300).length;
  const catDone = new Set(cookedNums.filter((n) => n <= 300).map((n) => RECIPES[n - 1].c));

  return (
    <Screen>
      <T mute small>Hey {s.name || 'Chef'}!</T>
      <H1>What are we cooking?</H1>

      <Card>
        <Row style={{ flexWrap: 'nowrap' }}>
          <Badge label={tier.name[0]} bg={TIER_BG[s.level]} ink={TIER_INK[s.level]} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: F.head, fontSize: 22, color: C.ink }}>{tier.name} level</Text>
            <T small mute>{total} recipes cooked so far</T>
          </View>
        </Row>
        {s.level < 2 && next ? (
          <>
            <View style={{ height: 16, borderWidth: 2, borderColor: C.ink, borderRadius: 99, overflow: 'hidden', marginTop: 10, marginBottom: 6 }} accessibilityRole="progressbar" accessibilityLabel="Progress to the next level" accessibilityValue={{ min: 0, max: NEED_TO_LEVEL + 1, now: steps }}>
              <View style={{ width: `${(steps / (NEED_TO_LEVEL + 1)) * 100}%`, height: '100%', backgroundColor: C.tomato }} />
            </View>
            <T small mute>
              To reach {next.name}: cook {NEED_TO_LEVEL} {tier.name} recipes ({Math.min(inTier, NEED_TO_LEVEL)}/{NEED_TO_LEVEL}) and the graduation recipe, #{grad?.n} {grad?.t}
              {gradDone ? ' ✓' : ''}.
            </T>
            {s.signoff === s.level + 1 ? (
              <T bold small style={{ marginTop: 8 }}>Waiting for your grown-up to sign off.</T>
            ) : ready ? (
              <Btn kind="yellow" title={`Ask for my ${next.name} sign-off`} style={{ marginTop: 10 }} onPress={() => set((x) => ({ ...x, signoff: x.level + 1 }))} />
            ) : grad ? (
              <Link href={`/recipe/${grad.n}`} style={{ marginTop: 6, color: C.blue, fontFamily: F.bodyBold }}>See the graduation recipe</Link>
            ) : null}
          </>
        ) : (
          <T small mute style={{ marginTop: 8 }}>You&apos;re a Legend. Now teach a recipe to a grown-up.</T>
        )}
      </Card>

      <HeroTile href="/spin" bg={C.sunny} icon="cone" title="Random recipe" sub="Spin for something at your level you haven't cooked yet." />
      <HeroTile href="/list" bg={C.sky} icon="apple" title="Send your grown-up the list" sub={`${s.list.length ? `${s.list.length} recipe${s.list.length > 1 ? 's' : ''} on your list.` : 'Your list is empty.'} Tap to send it.`} />
      <HeroTile href="/mine" bg={C.gum} icon="muffin" title="Save your own recipe" sub={`Invent it, write it, number it #${Math.max(300, ...s.mine.map((m) => m.n)) + 1}.`} />

      <Row style={{ flexWrap: 'nowrap' }}>
        <Link href="/fridge" asChild><Btn kind="white" title="What's in the fridge?" style={{ flex: 1 }} textStyle={{ fontSize: 17 }} /></Link>
        <Link href="/school" asChild><Btn kind="white" title="Kitchen School" style={{ flex: 1 }} textStyle={{ fontSize: 17 }} /></Link>
      </Row>

      <Row style={{ justifyContent: 'space-between', marginTop: 22 }}>
        <H2 style={{ marginBottom: 0 }}>Stickers</H2>
        <T small mute>{catDone.size}/12</T>
      </Row>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
        {CATS.map((c) => (
          <View key={c.name} style={{ opacity: catDone.has(c.name) ? 1 : 0.25 }} accessible accessibilityRole="image" accessibilityLabel={`${c.name} sticker ${catDone.has(c.name) ? 'earned' : 'not yet'}`}>
            <Sticker icon={c.icon} bg={c.col} size={50} />
          </View>
        ))}
      </View>
      <T small mute style={{ marginTop: 8 }}>Cook a recipe from each category to earn its sticker.</T>
    </Screen>
  );
}
