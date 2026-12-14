import Ionicons from '@expo/vector-icons/Ionicons'
import { Tabs } from 'expo-router/js-tabs'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { useI18n } from '@/snatch/i18n'
import { FONT, useTheme } from '@/snatch/theme'

export default function TabsLayout() {
  const { c } = useTheme()
  const { t } = useI18n()
  const insets = useSafeAreaInsets()
  const bottomPad = Math.max(insets.bottom, 8)
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: c.paper },
        tabBarActiveTintColor: c.signal,
        tabBarInactiveTintColor: c.ink2,
        tabBarHideOnKeyboard: true,
        tabBarLabelStyle: { fontFamily: FONT.monoBold, fontSize: 11 },
        tabBarStyle: {
          backgroundColor: c.paper,
          borderTopColor: c.ink,
          borderTopWidth: 2.5,
          height: 58 + bottomPad,
          paddingTop: 6,
          paddingBottom: bottomPad,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tab.hunt'),
          tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'scan' : 'scan-outline'} size={size} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="proof"
        options={{
          title: t('tab.proof'),
          tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'receipt' : 'receipt-outline'} size={size} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="me"
        options={{
          title: t('tab.me'),
          tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'person-circle' : 'person-circle-outline'} size={size} color={color as string} />,
        }}
      />
    </Tabs>
  )
}
