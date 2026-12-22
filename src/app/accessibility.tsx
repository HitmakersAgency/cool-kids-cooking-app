import { Linking, Text, View } from 'react-native';

import { Back, Card, H1, H2, Screen, T } from '@/components/ui';
import { A11Y } from '@/lib/a11y-statement';
import { C, F } from '@/theme';

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <View style={{ gap: 6 }}>
      {items.map((x) => (
        <View key={x} style={{ flexDirection: 'row', gap: 8 }}>
          <T aria-hidden>•</T>
          <T style={{ flex: 1 }}>{x}</T>
        </View>
      ))}
    </View>
  );
}

/** Accessibility Statement: same words as the book and websites (src/lib/a11y-statement.ts). */
export default function Accessibility() {
  return (
    <Screen>
      <Back label="Grown-ups" />
      <H1 accessibilityRole="header">Accessibility</H1>
      <T>{A11Y.intro}</T>
      <H2 accessibilityRole="header" style={{ marginTop: 18 }}>What we do</H2>
      <Bullets items={A11Y.does} />
      <H2 accessibilityRole="header" style={{ marginTop: 18 }}>How we check</H2>
      <T>{A11Y.checks}</T>
      <H2 accessibilityRole="header" style={{ marginTop: 18 }}>What we are still fixing</H2>
      <Bullets items={A11Y.known} />
      <H2 accessibilityRole="header" style={{ marginTop: 18 }}>Tell us about a problem</H2>
      <Card>
        <T>
          Found something hard to use? Tell us at{' '}
          <Text
            accessibilityRole="link"
            onPress={() => Linking.openURL(`mailto:${A11Y.contact}`)}
            style={{ fontFamily: F.bodyBold, color: C.blue, textDecorationLine: 'underline' }}>
            {A11Y.contact}
          </Text>
          . Say which screen, what you were trying to do, and what device and screen reader (if any) you used. We reply within 5 working days.
        </T>
      </Card>
      <T mute small style={{ marginTop: 12 }}>Last updated {A11Y.updated}.</T>
    </Screen>
  );
}
