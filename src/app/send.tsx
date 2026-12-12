import * as Clipboard from 'expo-clipboard';
import * as MailComposer from 'expo-mail-composer';
import { router } from 'expo-router';
import * as SMS from 'expo-sms';
import { useState } from 'react';
import { Linking, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Btn, Chip, Chips, H2, st, T } from '@/components/ui';
import { listMessage, useStore } from '@/lib/store';
import { C, F } from '@/theme';

const WHEN = ['tonight', 'tomorrow', 'this weekend', 'Saturday', 'Sunday'];

/**
 * Kid-safe send: the list can only go to contacts a grown-up added in the locked Grown-ups tab.
 * We open the phone's own Messages or Mail app with the text filled in; the kid presses send there.
 */
export default function Send() {
  const { s } = useStore();
  const [to, setTo] = useState(s.contacts[0]?.id);
  const [when, setWhen] = useState('this weekend');
  const [note, setNote] = useState('');
  const c = s.contacts.find((x) => x.id === to);
  const msg = listMessage(s, c, when);

  const send = async () => {
    if (!c) return;
    try {
      if (c.how === 'text') {
        if (Platform.OS !== 'web' && (await SMS.isAvailableAsync())) {
          await SMS.sendSMSAsync([c.addr], msg);
          return setNote('Messages opened. Press send there.');
        }
        const sep = Platform.OS === 'ios' ? '&' : '?';
        await Linking.openURL(`sms:${c.addr.replace(/[^\d+]/g, '')}${sep}body=${encodeURIComponent(msg)}`);
        return setNote('Messages opened. Press send there.');
      }
      if (Platform.OS !== 'web' && (await MailComposer.isAvailableAsync())) {
        await MailComposer.composeAsync({ recipients: [c.addr], subject: 'Shopping list for my recipe', body: msg });
        return setNote('Mail opened. Press send there.');
      }
      await Linking.openURL(`mailto:${encodeURIComponent(c.addr)}?subject=${encodeURIComponent('Shopping list for my recipe')}&body=${encodeURIComponent(msg)}`);
      setNote('Mail opened. Press send there.');
    } catch {
      setNote("Couldn't open that app. Tap Copy and paste it into a message.");
    }
  };

  const copy = async () => {
    await Clipboard.setStringAsync(msg);
    setNote('Copied. Paste it into a text or email.');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.paper }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <H2>Send the list</H2>
        {s.contacts.length ? (
          <>
            <Text style={st.label}>Who&apos;s shopping?</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {s.contacts.map((x) => (
                <Pressable key={x.id} onPress={() => setTo(x.id)} accessibilityRole="button" accessibilityState={{ selected: x.id === to }} style={{ minHeight: 48, paddingHorizontal: 16, borderRadius: 99, borderWidth: 2.5, borderColor: C.ink, justifyContent: 'center', backgroundColor: x.id === to ? C.blue : C.white }}>
                  <Text style={{ fontFamily: F.bodyBold, color: x.id === to ? C.white : C.ink }}>{x.name}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={st.label}>When do you want to cook?</Text>
            <Chips>
              {WHEN.map((w) => <Chip key={w} label={w} on={w === when} onPress={() => setWhen(w)} />)}
            </Chips>
            <Text style={st.label}>Your message</Text>
            <View style={{ backgroundColor: C.white, borderWidth: 2, borderColor: C.ink, borderStyle: 'dashed', borderRadius: 16, padding: 12 }}>
              <T small>{msg}</T>
            </View>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
              <Btn kind="blue" title={`${c?.how === 'email' ? 'Email' : 'Text'} ${c?.name ?? ''}`} style={{ flex: 1 }} onPress={send} />
              <Btn kind="white" title="Copy" style={{ flex: 1 }} onPress={copy} />
            </View>
            {!!note && <T bold small style={{ marginTop: 10 }} accessibilityLiveRegion="polite">{note}</T>}
            <T small mute style={{ marginTop: 8 }}>
              Goes to {c?.name} at {c?.addr}. Only people your grown-up added can get your list.
            </T>
          </>
        ) : (
          <>
            <View style={{ backgroundColor: C.infoBg, borderWidth: 2.5, borderColor: C.blue, borderRadius: 16, padding: 12, marginBottom: 14 }}>
              <T small>No family contacts yet. Ask your grown-up to open the <T small bold>Grown-ups</T> tab and add who does the shopping.</T>
            </View>
            <Btn title="Get my grown-up" onPress={() => { router.back(); router.navigate('/grownups'); }} />
          </>
        )}
        <Btn kind="white" title="Close" style={{ marginTop: 12 }} onPress={() => router.back()} />
      </ScrollView>
    </SafeAreaView>
  );
}
