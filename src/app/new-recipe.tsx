import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { Back, Btn, Chip, H1, Row, Screen, st, T } from '@/components/ui';
import { useStore } from '@/lib/store';
import { C } from '@/theme';

const HEAT = ['No heat', 'Microwave', 'Toaster', 'Stove', 'Oven'];

export default function NewRecipe() {
  const { s, set } = useStore();
  const n = Math.max(300, ...s.mine.map((m) => m.n)) + 1;
  const [f, setF] = useState({ t: '', k: '', s: 'Serves 2', tm: '15 min', h: 'No heat', g: '', d: '', p: '', photo: '' });
  const [err, setErr] = useState('');
  const up = (k: keyof typeof f) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  const lines = (v: string) => v.split('\n').map((x) => x.trim()).filter(Boolean);

  const pick = async () => {
    // Photo library only: the app never asks for the camera or microphone.
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [4, 3], quality: 0.6 });
    if (!res.canceled && res.assets[0]) setF((x) => ({ ...x, photo: res.assets[0].uri }));
  };

  const save = () => {
    if (!f.t.trim() || !lines(f.g).length || !lines(f.d).length) return setErr('Give it a name, what you need, and the steps.');
    set((x) => ({
      ...x,
      mine: [...x.mine, { n, t: f.t.trim(), k: f.k.trim(), s: f.s.trim() || 'Serves 2', tm: f.tm.trim() || '15 min', h: f.h, g: lines(f.g), d: lines(f.d), p: f.p.trim(), share: 'none', photo: f.photo }],
    }));
    router.replace(`/recipe/${n}`);
  };

  const field = (label: string, k: keyof typeof f, opts: Partial<React.ComponentProps<typeof TextInput>> = {}) => (
    <>
      <Text style={st.label}>{label}</Text>
      <TextInput value={f[k]} onChangeText={up(k)} style={[st.input, opts.multiline && { minHeight: 110, textAlignVertical: 'top' }]} placeholderTextColor={C.mute} accessibilityLabel={label} {...opts} />
    </>
  );

  return (
    <Screen>
      <Back label="My recipes" />
      <H1>New recipe #{n}</H1>
      {field('Name it', 't', { maxLength: 60, placeholder: 'My Famous Nacho Stack' })}
      {field('Hook line', 'k', { maxLength: 120, placeholder: 'Why is it awesome?' })}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}>{field('Serves', 's', { maxLength: 20 })}</View>
        <View style={{ flex: 1 }}>{field('Time', 'tm', { maxLength: 20 })}</View>
      </View>
      <Text style={st.label}>Heat</Text>
      <Row>{HEAT.map((h) => <Chip key={h} label={h} on={f.h === h} onPress={() => up('h')(h)} />)}</Row>
      {field('You need (one per line)', 'g', { multiline: true })}
      {field('Do it (one step per line)', 'd', { multiline: true })}
      {field('Pro tip', 'p', { maxLength: 140 })}
      <Text style={st.label}>Photo</Text>
      {f.photo ? <Image source={{ uri: f.photo }} style={{ width: '100%', aspectRatio: 4 / 3, borderRadius: 16, borderWidth: 2.5, borderColor: C.ink, marginBottom: 8 }} accessibilityLabel="Your recipe photo" /> : null}
      <Btn kind="white" title={f.photo ? 'Change photo' : '+ Add a picture'} onPress={pick} />
      <T small mute style={{ marginTop: 10 }}>Your recipe stays private until you ask to share it and a grown-up says yes.</T>
      {!!err && <T bold small style={{ color: C.tomatoText, marginTop: 8 }}>{err}</T>}
      <Btn title="Save to my cookbook" style={{ marginTop: 12 }} onPress={save} />
    </Screen>
  );
}
