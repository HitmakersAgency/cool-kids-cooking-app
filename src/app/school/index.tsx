import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Back, H1, Screen, Sticker, T } from '@/components/ui';
import { SCHOOL } from '@/lib/data';
import { C, F } from '@/theme';

export default function School() {
  return (
    <Screen>
      <Back label="Home" />
      <H1>Kitchen School</H1>
      <T small mute style={{ marginBottom: 8 }}>{SCHOOL.intro}</T>
      {SCHOOL.skills.map((s) => (
        <Link key={s.n} href={`/school/${s.n}`} asChild>
          <Pressable accessibilityRole="link" style={{ flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 10, borderBottomWidth: 2, borderBottomColor: C.soft }}>
            <Sticker icon={s.icon} bg={C.sky} size={44} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: F.bodyBold, fontSize: 16, color: C.ink }}>S{String(s.n).padStart(2, '0')} {s.title}</Text>
              <T small mute>Need it by {s.need}</T>
            </View>
            <Text style={{ fontSize: 22, color: C.ink }}>›</Text>
          </Pressable>
        </Link>
      ))}
    </Screen>
  );
}
