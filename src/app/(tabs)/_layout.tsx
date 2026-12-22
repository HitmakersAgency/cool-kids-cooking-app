import { Image } from 'expo-image';
import { TabList, Tabs, TabSlot, TabTrigger, TabTriggerSlotProps } from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ICONS } from '@/lib/data';
import { useStore } from '@/lib/store';
import { C, F } from '@/theme';

type TabProps = Omit<TabTriggerSlotProps, 'ref'> & Pick<ComponentProps<typeof Pressable>, 'ref'> & { icon: string; label: string; count?: number };

function TabButton({ icon, label, count, isFocused, ...props }: TabProps) {
  return (
  <Pressable
    {...props}
    accessibilityRole="tab"
    accessibilityState={{ selected: !!isFocused }}
    style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8, minHeight: 58, backgroundColor: isFocused ? C.sunny : C.white }}>
    <Image source={ICONS[icon]} style={{ width: 28, height: 28 }} accessibilityLabel="" accessible={false} />
    <Text style={{ fontFamily: F.bodySemi, fontSize: 12, color: C.ink }}>{label}</Text>
    {!!count && (
      <View style={{ position: 'absolute', top: 4, right: '22%', backgroundColor: C.tomato, borderColor: C.ink, borderWidth: 2, borderRadius: 99, minWidth: 20, paddingHorizontal: 4 }}>
        <Text style={{ color: C.ink, fontSize: 11, textAlign: 'center', fontFamily: F.bodyBold }}>{count}</Text>
      </View>
    )}
  </Pressable>
  );
}

export default function TabLayout() {
  const { s } = useStore();
  const insets = useSafeAreaInsets();
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />
      <TabList accessibilityRole="tablist" style={{ flexDirection: 'row', borderTopWidth: 3, borderTopColor: C.ink, backgroundColor: C.white, paddingBottom: insets.bottom }}>
        <TabTrigger name="index" href="/" asChild>
          <TabButton icon="cone" label="Home" />
        </TabTrigger>
        <TabTrigger name="recipes" href="/recipes" asChild>
          <TabButton icon="pot" label="Recipes" />
        </TabTrigger>
        <TabTrigger name="list" href="/list" asChild>
          <TabButton icon="apple" label="List" count={s.list.length} />
        </TabTrigger>
        <TabTrigger name="mine" href="/mine" asChild>
          <TabButton icon="muffin" label="Mine" />
        </TabTrigger>
        <TabTrigger name="grownups" href="/grownups" asChild>
          <TabButton icon="cup" label="Grown-ups" />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}
