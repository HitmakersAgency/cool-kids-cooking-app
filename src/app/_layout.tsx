import { Lexend_400Regular, Lexend_600SemiBold, Lexend_700Bold } from '@expo-google-fonts/lexend';
import { LilitaOne_400Regular } from '@expo-google-fonts/lilita-one';
import { PatrickHand_400Regular } from '@expo-google-fonts/patrick-hand';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { StoreProvider, useStore } from '@/lib/store';
import { C } from '@/theme';

SplashScreen.preventAutoHideAsync();

function Nav() {
  const { ready } = useStore();
  const [fonts] = useFonts({ LilitaOne_400Regular, Lexend_400Regular, Lexend_600SemiBold, Lexend_700Bold, PatrickHand_400Regular });
  useEffect(() => {
    if (ready && fonts) SplashScreen.hideAsync();
  }, [ready, fonts]);
  if (!ready || !fonts) return null;
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.paper } }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="cook/[n]" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
      <Stack.Screen name="send" options={{ presentation: 'modal' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <StoreProvider>
      <StatusBar style="dark" />
      <Nav />
    </StoreProvider>
  );
}
