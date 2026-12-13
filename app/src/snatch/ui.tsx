import type { ReactNode } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native'

import { useI18n } from './i18n'
import { FONT, hardShadow, useTheme } from './theme'
import type { Arch } from './types'

export const ART: Record<Arch | 'minion' | 'logo', number> = {
  warden: require('../../assets/art/villain-warden.png'),
  jitter: require('../../assets/art/villain-jitter.png'),
  hoarder: require('../../assets/art/villain-hoarder.png'),
  dumper: require('../../assets/art/villain-dumper.png'),
  frostbite: require('../../assets/art/villain-frostbite.png'),
  printer: require('../../assets/art/villain-printer.png'),
  fresh: require('../../assets/art/villain-fresh.png'),
  minion: require('../../assets/art/villain-minion.png'),
  logo: require('../../assets/art/logo-mark.png'),
}

type Variant = 'display' | 'title' | 'body' | 'mono' | 'kicker' | 'small'

// One text component so every screen uses the same three faces.
export function T({ v = 'body', color, style, children, ...rest }: TextProps & { v?: Variant; color?: string; style?: StyleProp<TextStyle> }) {
  const { c } = useTheme()
  const { info } = useI18n()
  const styles: Record<Variant, TextStyle> = {
    display: { fontFamily: FONT.display, fontSize: 34, lineHeight: 38, letterSpacing: -0.6 },
    title: { fontFamily: FONT.display, fontSize: 20, lineHeight: 24 },
    body: { fontFamily: FONT.mono, fontSize: 14, lineHeight: 20 },
    mono: { fontFamily: FONT.monoBold, fontSize: 13, lineHeight: 18 },
    kicker: { fontFamily: FONT.monoBold, fontSize: 11, lineHeight: 15, letterSpacing: 1.1, textTransform: 'uppercase' },
    small: { fontFamily: FONT.mono, fontSize: 12, lineHeight: 16 },
  }
  const base = styles[v]
  return (
    <Text
      {...rest}
      style={[base, { color: color ?? (v === 'kicker' || v === 'small' ? c.ink2 : c.ink), writingDirection: info.rtl ? 'rtl' : 'ltr' }, style]}
    >
      {children}
    </Text>
  )
}

export function Btn({
  label,
  onPress,
  kind = 'primary',
  busy,
  disabled,
  icon,
  style,
}: {
  label: string
  onPress?: () => void
  kind?: 'primary' | 'ghost' | 'dark'
  busy?: boolean
  disabled?: boolean
  icon?: ReactNode
  style?: StyleProp<ViewStyle>
}) {
  const { c } = useTheme()
  const bg = kind === 'primary' ? c.signal : kind === 'dark' ? c.night : c.card
  const fg = kind === 'primary' ? c.night : kind === 'dark' ? c.cream : c.ink
  const edge = kind === 'ghost' ? c.ink : c.night
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled || busy}
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        { backgroundColor: bg, borderColor: edge, opacity: disabled ? 0.5 : 1 },
        pressed ? { transform: [{ translateX: 3 }, { translateY: 3 }] } : hardShadow(edge),
        style,
      ]}
    >
      {busy ? <ActivityIndicator color={fg} /> : icon}
      <Text style={[s.btnText, { color: fg }]}>{label}</Text>
    </Pressable>
  )
}

export function Card({ children, style, tone }: { children: ReactNode; style?: StyleProp<ViewStyle>; tone?: string }) {
  const { c } = useTheme()
  return <View style={[s.card, { backgroundColor: tone ?? c.card, borderColor: c.ink }, hardShadow(c.ink), style]}>{children}</View>
}

export function Bar({ pct, color, label }: { pct: number; color: string; label?: string }) {
  return (
    <View style={s.barWrap} accessibilityLabel={label} accessibilityValue={{ min: 0, max: 100, now: Math.round(pct) }}>
      <View style={[s.barFill, { width: `${Math.max(0, Math.min(100, pct))}%`, backgroundColor: color }]} />
    </View>
  )
}

export function Chip({ label, dark }: { label: string; dark?: boolean }) {
  const { c } = useTheme()
  return (
    <View style={[s.chip, dark ? { backgroundColor: 'rgba(22,18,14,0.82)', borderColor: 'rgba(242,236,223,0.25)' } : { backgroundColor: c.card, borderColor: c.ink }]}>
      <Text style={[s.chipText, { color: dark ? c.cream : c.ink }]}>{label}</Text>
    </View>
  )
}

export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}>{children}</View>
}

export const short = (a: string, n = 4) => (a.length > n * 2 + 1 ? `${a.slice(0, n)}…${a.slice(-n)}` : a)

export function walletError(e: unknown, t: ReturnType<typeof useI18n>['t']) {
  const msg = e instanceof Error ? e.message : typeof e === 'object' && e && 'message' in e ? String((e as { message: unknown }).message) : String(e)
  const code = typeof e === 'object' && e && 'code' in e ? String((e as { code: unknown }).code) : ''
  if (code === 'ERROR_ASSOCIATION_CANCELLED' || /cancel|declined|rejected/i.test(msg)) return t('err.cancel')
  return t('err.generic', { msg })
}

const s = StyleSheet.create({
  btn: {
    minHeight: 52,
    borderWidth: 2.5,
    borderRadius: 12,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  btnText: { fontFamily: FONT.display, fontSize: 16, letterSpacing: 0.2 },
  card: { borderWidth: 2.5, borderRadius: 16, padding: 16 },
  barWrap: { height: 12, borderRadius: 6, borderWidth: 2, borderColor: '#16120e', backgroundColor: 'rgba(242,236,223,0.18)', overflow: 'hidden' },
  barFill: { height: '100%' },
  chip: { borderWidth: 1.5, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  chipText: { fontFamily: FONT.monoBold, fontSize: 12 },
})
