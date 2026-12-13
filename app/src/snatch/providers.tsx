import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MobileWalletProvider, type AppIdentity } from '@wallet-ui/react-native-kit'
import { StatusBar } from 'expo-status-bar'
import type { ReactNode } from 'react'
import { View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { DEVNET, SITE } from './config'
import { I18nProvider } from './i18n'
import { ThemeProvider, useTheme } from './theme'

// The wallet shows this name and icon when it asks the player to approve.
const identity: AppIdentity = { name: 'Snatchdrop', uri: SITE, icon: 'favicon.png' }
const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 60_000 } } })

export function Providers({ children }: { children: ReactNode }) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <I18nProvider>
              <MobileWalletProvider cluster={DEVNET} identity={identity}>
                <Surface>{children}</Surface>
              </MobileWalletProvider>
            </I18nProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

function Surface({ children }: { children: ReactNode }) {
  const { c, dark } = useTheme()
  return (
    <View style={{ flex: 1, backgroundColor: c.paper }}>
      {children}
      <StatusBar style={dark ? 'light' : 'dark'} />
    </View>
  )
}
