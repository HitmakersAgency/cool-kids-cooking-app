import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

import { Back, Badge, Card, H1, H2, Row, Screen, T } from '@/components/ui';
import { SCHOOL } from '@/lib/data';
import { C, F } from '@/theme';

export default function Skill() {
  const { n } = useLocalSearchParams<{ n: string }>();
  const s = SCHOOL.skills[Number(n) - 1];
  if (!s) return <Screen><Back /><T>Skill not found.</T></Screen>;
  return (
    <Screen pad={false}>
      <View style={{ backgroundColor: C.sky, padding: 16, paddingTop: 4, borderBottomWidth: 3, borderBottomColor: C.ink }}>
        <Back label="Kitchen School" />
        <Row>
          <Badge label={`S${String(s.n).padStart(2, '0')}`} bg={C.blue} ink={C.white} />
          <View style={{ backgroundColor: C.white, borderWidth: 2, borderColor: C.ink, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 3 }}>
            <Text style={{ fontFamily: F.bodyBold, fontSize: 13, color: C.ink }}>Need it by {s.need}</Text>
          </View>
        </Row>
        <H1 style={{ marginTop: 10 }}>{s.title}</H1>
        <T>{s.hook}</T>
      </View>
      <View style={{ padding: 16 }}>
        <T><T bold>Why it matters:</T> {s.why}</T>
        <H2 style={{ marginTop: 16 }}>How to do it</H2>
        {s.steps.map((x, i) => (
          <View key={i} style={{ flexDirection: 'row', gap: 10, marginBottom: 8 }}>
            <Text style={{ fontFamily: F.head, fontSize: 20, color: C.tomatoText, width: 24 }}>{i + 1}</Text>
            <T style={{ flex: 1 }}>{x}</T>
          </View>
        ))}
        <Card style={{ marginTop: 10 }}>
          <T bold>Pros do</T>
          {s.yes.map((x, i) => <T key={i} small>• {x}</T>)}
          <T bold style={{ marginTop: 10 }}>Pros don&apos;t</T>
          {s.no.map((x, i) => <T key={i} small>• {x}</T>)}
        </Card>
        <View style={{ backgroundColor: C.sunny, borderWidth: 2, borderColor: C.ink, borderRadius: 16, padding: 14, transform: [{ rotate: '-1deg' }] }}>
          <Text style={{ fontFamily: F.hand, fontSize: 22, lineHeight: 27, color: C.ink }}>Pro tip: {s.pro}</Text>
        </View>
        <T small mute style={{ marginTop: 12 }}>A 15-second skill video will play here.</T>
        <T small mute style={{ marginTop: 10 }}><T small bold>Grown-Up Corner:</T> {s.grown}</T>
      </View>
    </Screen>
  );
}
