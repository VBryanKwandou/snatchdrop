import '../global.css'

import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'

import { Providers } from '@/snatch/providers'

void SplashScreen.preventAutoHideAsync()

export default function Layout() {
  const [loaded, error] = useFonts({
    ArchivoDisplay: require('../../assets/fonts/Archivo-Display-Bold.ttf'),
    PlexMono: require('../../assets/fonts/IBMPlexMono-Regular.ttf'),
    PlexMonoSemi: require('../../assets/fonts/IBMPlexMono-SemiBold.ttf'),
  })
  const ready = loaded || !!error

  useEffect(() => {
    if (ready) void SplashScreen.hideAsync()
  }, [ready])

  if (!ready) return null

  return (
    <Providers>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="duel/[id]" options={{ animation: 'slide_from_bottom', gestureEnabled: false }} />
      </Stack>
    </Providers>
  )
}
