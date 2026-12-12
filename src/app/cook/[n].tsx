import * as Haptics from 'expo-haptics';
import { useKeepAwake } from 'expo-keep-awake';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, Text, Vibration, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Btn, Sticker, T } from '@/components/ui';
import { catOf } from '@/lib/data';
import { clock, timerSecs } from '@/lib/qty';
import { getRecipe, useStore } from '@/lib/store';
import { C, F, shadow } from '@/theme';

/** Big-text, one-step-at-a-time cooking with built-in timers. Keeps the screen awake. */
export default function CookAlong() {
  useKeepAwake();
  const { n: param } = useLocalSearchParams<{ n: string }>();
  const n = Number(param);
  const { s, set } = useStore();
  const r = getRecipe(s, n);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [rang, setRang] = useState(false);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = () => {
    if (tick.current) clearInterval(tick.current);
    tick.current = null;
  };
  useEffect(() => stop, []);
  const goTo = (next: number) => {
    stop();
    setLeft(0);
    setRunning(false);
    setRang(false);
    setI(next);
  };

  if (!r) return null;
  const last = r.d.length + 1;
  const step = i > 0 && i < last ? r.d[i - 1] : '';
  const secs = step ? timerSecs(step) : 0;
  const cat = r.mine ? undefined : catOf(r.c);

  const toggleTimer = () => {
    if (running) {
      stop();
      setRunning(false);
      return;
    }
    const start = left || secs;
    setLeft(start);
    setRunning(true);
    setRang(false);
    tick.current = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          stop();
          setRunning(false);
          setRang(true);
          if (Platform.OS !== 'web') {
            Vibration.vibrate([0, 400, 200, 400, 200, 400]);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
          }
          return 0;
        }
        return v - 1;
      });
    }, 1000);
  };

  const done = () => {
    set((st) => ({ ...st, cooked: { ...st.cooked, [n]: (st.cooked[n] ?? 0) + 1 } }));
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.blue, padding: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <Text style={{ fontFamily: F.head, fontSize: 20, color: C.white, flex: 1 }} numberOfLines={1}>#{n} {r.t}</Text>
        <Pressable onPress={() => router.back()} accessibilityRole="button" style={{ backgroundColor: C.white, borderWidth: 2.5, borderColor: C.ink, borderRadius: 99, minHeight: 44, paddingHorizontal: 16, justifyContent: 'center' }}>
          <Text style={{ fontFamily: F.bodyBold, color: C.ink }}>Close</Text>
        </Pressable>
      </View>
      <View style={{ flexDirection: 'row', gap: 4, marginVertical: 12 }}>
        {Array.from({ length: last + 1 }, (_, k) => (
          <View key={k} style={{ flex: 1, height: 8, borderRadius: 99, backgroundColor: k <= i ? C.sunny : '#ffffff55' }} />
        ))}
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        {i === 0 ? (
          <>
            <Text style={{ fontFamily: F.head, fontSize: 22, color: C.sunny }}>Get ready</Text>
            <Text style={big}>Wash your hands, apron on, and get everything out.</Text>
            {r.g.map((g, k) => (
              <Text key={k} style={{ fontFamily: F.body, fontSize: 18, color: C.white, marginBottom: 4 }}>• {g}</Text>
            ))}
          </>
        ) : i < last ? (
          <>
            <Text style={{ fontFamily: F.head, fontSize: 22, color: C.sunny }}>Step {i} of {r.d.length}</Text>
            <Text style={big} accessibilityLiveRegion="polite">{step}</Text>
            {secs > 0 && (
              <View style={{ backgroundColor: rang ? C.sunny : C.white, borderWidth: 3, borderColor: C.ink, borderRadius: 20, padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', ...shadow(3) }}>
                <Text style={{ fontFamily: F.head, fontSize: 40, color: C.ink, fontVariant: ['tabular-nums'] }}>{rang ? 'Time!' : clock(left || secs)}</Text>
                <Btn title={running ? 'Pause' : left ? 'Resume' : rang ? 'Again' : 'Start timer'} onPress={toggleTimer} />
              </View>
            )}
          </>
        ) : (
          <View style={{ alignItems: 'center' }}>
            <Sticker icon={cat?.icon ?? 'muffin'} bg={C.sunny} size={110} />
            <Text style={[big, { textAlign: 'center' }]}>You made {r.t}!</Text>
            <T style={{ color: C.white, textAlign: 'center' }}>Snap a picture, then clean up like a pro. Kitchen clean, cook done.</T>
          </View>
        )}
      </ScrollView>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
        <Btn kind="white" title="Back" style={{ flex: 1 }} disabled={i === 0} onPress={() => goTo(Math.max(0, i - 1))} />
        {i < last ? (
          <Btn kind="yellow" title={i === last - 1 ? 'Done!' : 'Next step'} style={{ flex: 2 }} onPress={() => goTo(i + 1)} />
        ) : (
          <Btn kind="yellow" title={s.cooked[n] ? 'Cooked it again!' : 'I cooked it!'} style={{ flex: 2 }} onPress={done} />
        )}
      </View>
    </SafeAreaView>
  );
}

const big = { fontFamily: F.bodySemi, fontSize: 28, lineHeight: 37, color: C.white, marginVertical: 12 } as const;
