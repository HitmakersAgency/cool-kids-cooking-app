import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Switch, Text, TextInput, View } from 'react-native';

import Checkbox from '@/components/checkbox';
import { Btn, Card, Chip, H1, H2, Row, Screen, st, T } from '@/components/ui';
import { Allergen, AL_NAME, NEED_TO_LEVEL, TIERS } from '@/lib/data';
import { Contact, fresh, listItems, useStore } from '@/lib/store';
import { C, F } from '@/theme';

function A11yLink() {
  return (
    <Pressable onPress={() => router.push('/accessibility')} accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center', marginTop: 8 }}>
      <Text style={{ fontFamily: F.bodyBold, fontSize: 15, color: C.blue, textDecorationLine: 'underline' }}>Accessibility statement</Text>
    </Pressable>
  );
}

// Unlock lasts until the app is closed. Not stored on disk.
let unlockedThisSession = false;
const newGate = () => [6 + Math.floor(Math.random() * 4), 6 + Math.floor(Math.random() * 4)];

function Gate({ onUnlock }: { onUnlock: () => void }) {
  const { s, set } = useStore();
  const [gate, setGate] = useState(newGate);
  const [stage, setStage] = useState<'math' | 'pin' | 'newpin'>(s.pin ? 'pin' : 'math');
  const [v, setV] = useState('');
  const [msg, setMsg] = useState('');

  const submit = () => {
    if (stage === 'math') {
      if (Number(v) === gate[0] * gate[1]) {
        setStage('newpin');
        setMsg('');
      } else {
        setGate(newGate());
        setMsg('Not quite. Grown-ups only!');
      }
    } else if (stage === 'newpin') {
      if (!/^\d{4}$/.test(v)) return setMsg('Use 4 numbers.');
      set((x) => ({ ...x, pin: v }));
      onUnlock();
    } else {
      if (v === s.pin) onUnlock();
      else setMsg('Wrong PIN.');
    }
    setV('');
  };

  const label = stage === 'math' ? `What is ${gate[0]} × ${gate[1]}?` : stage === 'newpin' ? 'Pick a 4-number grown-up PIN' : 'Grown-up PIN';
  return (
    <Screen pad={false}>
      <View style={{ backgroundColor: C.ink, padding: 16, paddingTop: 20 }}>
        <H1 style={{ color: C.white }}>Grown-ups only</H1>
        <T style={{ color: '#D9DAF0' }}>Family contacts, allergies and approvals live here. Kids, go get your grown-up.</T>
      </View>
      <View style={{ padding: 16 }}>
        <Card>
          <Text style={st.label}>{label}</Text>
          <TextInput value={v} onChangeText={setV} onSubmitEditing={submit} keyboardType="number-pad" secureTextEntry={stage !== 'math'} maxLength={4} style={st.input} accessibilityLabel={label} autoFocus />
          {!!msg && <T small bold style={{ color: C.tomatoText, marginTop: 6 }}>{msg}</T>}
          <Btn kind="blue" title={stage === 'newpin' ? 'Save PIN' : 'Unlock'} style={{ marginTop: 12 }} onPress={submit} />
          {stage === 'pin' && (
            <Pressable onPress={() => { setStage('math'); setMsg(''); }} style={{ minHeight: 44, justifyContent: 'center', marginTop: 6 }}>
              <T small style={{ color: C.blue }}>Forgot the PIN?</T>
            </Pressable>
          )}
        </Card>
        <A11yLink />
      </View>
    </Screen>
  );
}

export default function Grownups() {
  const { s, set } = useStore();
  const [unlocked, setUnlocked] = useState(unlockedThisSession);
  const [form, setForm] = useState<{ name: string; how: Contact['how']; addr: string }>({ name: '', how: 'text', addr: '' });
  const [err, setErr] = useState('');
  const [sure, setSure] = useState(false);

  if (!unlocked) return <Gate onUnlock={() => { unlockedThisSession = true; setUnlocked(true); }} />;

  const pending = s.mine.filter((m) => m.share === 'pending');
  const items = listItems(s).filter((i) => !s.have[i.id]);
  const addContact = () => {
    const ok = form.how === 'email' ? /^\S+@\S+\.\S+$/.test(form.addr.trim()) : form.addr.replace(/\D/g, '').length >= 7;
    if (!form.name.trim()) return setErr('Add a name the kid will see.');
    if (!ok) return setErr(form.how === 'email' ? "That email doesn't look right." : 'That number looks too short.');
    set((x) => ({ ...x, contacts: [...x.contacts, { id: `c${Date.now()}`, name: form.name.trim(), how: form.how, addr: form.addr.trim() }] }));
    setForm({ name: '', how: form.how, addr: '' });
    setErr('');
  };
  const setShare = (n: number, share: 'approved' | 'none') => set((x) => ({ ...x, mine: x.mine.map((m) => (m.n === n ? { ...m, share } : m)) }));

  return (
    <Screen pad={false}>
      <View style={{ backgroundColor: C.ink, padding: 16, paddingTop: 20 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <H1 style={{ color: C.white, marginBottom: 0 }}>Grown-ups</H1>
          <Chip label="Lock" onPress={() => { unlockedThisSession = false; setUnlocked(false); }} />
        </Row>
        <T style={{ color: '#D9DAF0', marginTop: 6 }}>Kid-safe by design: no public profiles, no chat with strangers, no ads.</T>
      </View>
      <View style={{ padding: 16 }}>
        <H2>Approvals</H2>
        {s.signoff != null && (
          <Card>
            <T bold>Level up to {TIERS[s.signoff].name}?</T>
            <T small mute style={{ marginVertical: 6 }}>{s.name || 'Your kid'} cooked {NEED_TO_LEVEL}+ {TIERS[s.signoff - 1].name} recipes and the graduation recipe.</T>
            <Row style={{ flexWrap: 'nowrap' }}>
              <Btn title="Approve" style={{ flex: 1 }} onPress={() => set((x) => ({ ...x, level: x.signoff ?? x.level, signoff: null }))} />
              <Btn kind="white" title="Not yet" style={{ flex: 1 }} onPress={() => set((x) => ({ ...x, signoff: null }))} />
            </Row>
          </Card>
        )}
        {pending.map((m) => (
          <Card key={m.n}>
            <T bold>Share #{m.n} {m.t} with the family cookbook?</T>
            <T small mute style={{ marginVertical: 6 }}>{m.k}</T>
            <Row style={{ flexWrap: 'nowrap' }}>
              <Btn title="Approve" style={{ flex: 1 }} onPress={() => setShare(m.n, 'approved')} />
              <Btn kind="white" title="Keep private" style={{ flex: 1 }} onPress={() => setShare(m.n, 'none')} />
            </Row>
          </Card>
        ))}
        {s.signoff == null && !pending.length && <T small mute>Nothing waiting right now.</T>}

        <H2 style={{ marginTop: 22 }}>Family contacts</H2>
        <T small mute>The only people the shopping list can go to. Any name works: Dad, Grandma, Auntie, Coach.</T>
        {s.contacts.map((c) => (
          <Row key={c.id} style={{ justifyContent: 'space-between', flexWrap: 'nowrap', paddingVertical: 10, borderBottomWidth: 1.5, borderBottomColor: C.soft }}>
            <View style={{ flex: 1 }}>
              <T bold>{c.name}</T>
              <T small mute>{c.how === 'email' ? 'Email' : 'Text'} · {c.addr}</T>
            </View>
            <Chip label="Remove" onPress={() => set((x) => ({ ...x, contacts: x.contacts.filter((y) => y.id !== c.id) }))} />
          </Row>
        ))}
        <Card style={{ marginTop: 12 }}>
          <Text style={st.label}>Name the kid will see</Text>
          <TextInput value={form.name} onChangeText={(name) => setForm((f) => ({ ...f, name }))} maxLength={30} placeholder="Grandma" placeholderTextColor={C.mute} style={st.input} />
          <Text style={st.label}>Send by</Text>
          <Row>
            <Chip label="Text message" on={form.how === 'text'} onPress={() => setForm((f) => ({ ...f, how: 'text' }))} />
            <Chip label="Email" on={form.how === 'email'} onPress={() => setForm((f) => ({ ...f, how: 'email' }))} />
          </Row>
          <Text style={st.label}>{form.how === 'email' ? 'Email' : 'Phone number'}</Text>
          <TextInput value={form.addr} onChangeText={(addr) => setForm((f) => ({ ...f, addr }))} maxLength={80} keyboardType={form.how === 'email' ? 'email-address' : 'phone-pad'} autoCapitalize="none" style={st.input} />
          {!!err && <T small bold style={{ color: C.tomatoText, marginTop: 6 }}>{err}</T>}
          <Btn kind="blue" title="Add contact" style={{ marginTop: 12 }} onPress={addContact} />
        </Card>

        <H2 style={{ marginTop: 10 }}>Allergy filter</H2>
        <T small mute>Flags come from the ingredient list automatically. Always check labels.</T>
        {(Object.keys(AL_NAME) as Allergen[]).map((a) => (
          <Row key={a} style={{ justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1.5, borderBottomColor: C.soft }}>
            <T bold>{AL_NAME[a]}</T>
            <Switch value={s.al[a]} onValueChange={(v) => set((x) => ({ ...x, al: { ...x.al, [a]: v } }))} trackColor={{ true: C.blue, false: '#ccc' }} accessibilityLabel={`Flag ${AL_NAME[a]}`} />
          </Row>
        ))}
        <Text style={st.label}>Recipes with a flagged allergen</Text>
        <Row>
          <Chip label="Show with a warning" on={s.alMode === 'flag'} onPress={() => set((x) => ({ ...x, alMode: 'flag' }))} />
          <Chip label="Hide them" on={s.alMode === 'hide'} onPress={() => set((x) => ({ ...x, alMode: 'hide' }))} />
        </Row>

        <H2 style={{ marginTop: 22 }}>Shopping mode</H2>
        <T small mute>Check things off at the store. Your kid sees &quot;In the cart&quot; on their list.</T>
        {items.length ? items.map((i) => (
          <Checkbox key={i.id} checked={!!s.got[i.id]} label={i.txt} onChange={(v) => set((x) => ({ ...x, got: { ...x.got, [i.id]: v } }))} />
        )) : <T small mute style={{ marginTop: 6 }}>The list is empty.</T>}

        <H2 style={{ marginTop: 22 }}>Kid profile</H2>
        <Text style={st.label}>First name or nickname</Text>
        <TextInput value={s.name} onChangeText={(name) => set((x) => ({ ...x, name: name.slice(0, 20) }))} placeholder="Chef" placeholderTextColor={C.mute} style={st.input} />
        <Text style={st.label}>Level</Text>
        <Row>
          {TIERS.slice(0, 3).map((t, i) => <Chip key={t.name} label={t.name} on={s.level === i} onPress={() => set((x) => ({ ...x, level: i, signoff: null }))} />)}
        </Row>

        <Btn
          kind="white"
          title={sure ? 'Tap again to clear everything' : 'Clear all data on this device'}
          style={{ marginTop: 24 }}
          onPress={() => {
            if (!sure) return setSure(true);
            set(() => fresh());
            unlockedThisSession = false;
            setUnlocked(false);
            setSure(false);
          }}
        />
        <Text style={{ fontFamily: F.body, fontSize: 13, color: C.mute, marginTop: 10 }}>
          Everything stays on this device. No accounts, no tracking, no ads.
        </Text>
        <A11yLink />
      </View>
    </Screen>
  );
}
