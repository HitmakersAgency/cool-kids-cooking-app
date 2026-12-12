import { Pressable, Text, View } from 'react-native';

import { C, F } from '@/theme';

export default function Checkbox({ checked, onChange, label, strike, badge }: { checked: boolean; onChange: (v: boolean) => void; label: string; strike?: boolean; badge?: string }) {
  return (
    <Pressable
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1.5, borderBottomColor: C.soft, minHeight: 44 }}>
      <View style={{ width: 26, height: 26, borderRadius: 7, borderWidth: 2.5, borderColor: checked ? C.blue : C.ink, backgroundColor: checked ? C.blue : C.white, alignItems: 'center', justifyContent: 'center' }}>
        {checked && <Text style={{ color: C.white, fontFamily: F.bodyBold, fontSize: 15, lineHeight: 18 }}>✓</Text>}
      </View>
      <Text style={{ flex: 1, fontFamily: F.body, fontSize: 15, color: strike && checked ? C.mute : C.ink, textDecorationLine: strike && checked ? 'line-through' : 'none' }}>{label}</Text>
      {badge && (
        <View style={{ backgroundColor: C.green, borderRadius: 99, paddingHorizontal: 8, paddingVertical: 1 }}>
          <Text style={{ color: C.white, fontFamily: F.bodyBold, fontSize: 12 }}>{badge}</Text>
        </View>
      )}
    </Pressable>
  );
}
