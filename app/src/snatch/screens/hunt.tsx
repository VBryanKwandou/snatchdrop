import Ionicons from '@expo/vector-icons/Ionicons'
import { useQuery } from '@tanstack/react-query'
import { CameraView, useCameraPermissions } from 'expo-camera'
import { router, useFocusEffect } from 'expo-router'
import { Accelerometer } from 'expo-sensors'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Image, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { getVillains } from '../api'
import { formatUsd, useI18n } from '../i18n'
import { readNumber, readString, writeString } from '../storage'
import { FONT, hardShadow, useTheme } from '../theme'
import type { Villain } from '../types'
import { ART, Card, Chip, Row, T } from '../ui'
import { GeckoAttribution } from '../components/GeckoAttribution'

// Where coins hover inside the arena, as fractions of its size. Same layout as the web demo.
const SLOTS = [
  { x: 0.12, y: 0.16, s: 66, d: 0 },
  { x: 0.6, y: 0.11, s: 58, d: 1200 },
  { x: 0.36, y: 0.4, s: 76, d: 2100 },
  { x: 0.64, y: 0.56, s: 62, d: 600 },
  { x: 0.14, y: 0.62, s: 56, d: 1700 },
]

const openDuel = (v: Villain) => router.push(`/duel/${encodeURIComponent(v.id)}`)

export function HuntScreen() {
  const { c } = useTheme()
  const { t, lang } = useI18n()
  const insets = useSafeAreaInsets()
  const { width } = useWindowDimensions()
  const q = useQuery({ queryKey: ['villains'], queryFn: getVillains, refetchInterval: 5 * 60_000 })
  const [focused, setFocused] = useState(true)
  const [caught, setCaught] = useState(0)
  const [arena, setArena] = useState<'room' | 'camera'>(() => (readString('arena') === 'camera' ? 'camera' : 'room'))
  const [perm, requestPerm] = useCameraPermissions()
  const [denied, setDenied] = useState(false)

  useFocusEffect(
    useCallback(() => {
      setFocused(true)
      setCaught(readNumber('caught'))
      return () => setFocused(false)
    }, []),
  )

  const visible = (q.data?.villains || []).filter((v) => !v.hidden)
  const hidden = (q.data?.villains || []).filter((v) => v.hidden)
  const arenaW = width - 32
  const arenaH = Math.round(arenaW * 1.12)
  const cameraOn = arena === 'camera' && !!perm?.granted && focused

  async function toggleArena() {
    if (arena === 'camera') {
      setArena('room')
      writeString('arena', 'room')
      return
    }
    const p = perm?.granted ? perm : await requestPerm()
    if (p?.granted) {
      setDenied(false)
      setArena('camera')
      writeString('arena', 'camera')
    } else setDenied(true)
  }

  const updated = q.data ? new Date(q.data.updatedAt).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' }) : ''

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.paper }}
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 32, paddingHorizontal: 16, gap: 16 }}
      refreshControl={<RefreshControl refreshing={q.isRefetching} onRefresh={() => void q.refetch()} tintColor={c.signal} colors={[c.signal]} />}
    >
      <Row style={{ justifyContent: 'space-between' }}>
        <Row style={{ gap: 8 }}>
          <Image source={ART.logo} style={{ width: 34, height: 34 }} accessibilityIgnoresInvertColors />
          <Text style={{ fontFamily: FONT.display, fontSize: 22, color: c.ink }}>Snatchdrop</Text>
        </Row>
        <Chip label={t('hunt.caught', { n: caught })} />
      </Row>

      <View style={{ gap: 4 }}>
        <T v="kicker">{t('hunt.kicker')}</T>
        <T v="display">{t('hunt.title')}</T>
      </View>

      <View style={[s.arena, { height: arenaH, borderColor: c.ink }, hardShadow(c.ink, 6, 6)]}>
        {cameraOn ? (
          <>
            <CameraView style={StyleSheet.absoluteFill} facing="back" />
            <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(22,18,14,0.18)' }]} />
          </>
        ) : (
          <Image source={require('../../../assets/images/room.png')} style={StyleSheet.absoluteFill} resizeMode="cover" />
        )}
        <Finder />
        <View style={s.hud}>
          <Chip dark label={q.isLoading ? t('hunt.loading') : t('hunt.nearby', { n: Math.min(visible.length, SLOTS.length) })} />
        </View>
        <Coins villains={visible} w={arenaW} h={arenaH} active={focused} />
        {visible.length > 0 && <Blink text={t('hunt.tap')} />}
        <Pressable
          onPress={() => void toggleArena()}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={arena === 'camera' ? t('hunt.room') : t('hunt.camera')}
          style={[s.toggle, { backgroundColor: c.gold, borderColor: c.night }]}
        >
          <Ionicons name={arena === 'camera' ? 'home-outline' : 'camera-outline'} size={16} color={c.night} />
          <Text style={{ fontFamily: FONT.monoBold, fontSize: 12, color: c.night }}>{arena === 'camera' ? t('hunt.room') : t('hunt.camera')}</Text>
        </Pressable>
      </View>
      {denied && <T v="small">{t('hunt.cameraDenied')}</T>}
      {q.isError && <T v="small" color={c.brick}>{t('hunt.error')}</T>}
      {q.data && <GeckoAttribution updated={updated || undefined} />}
      {!q.data && <GeckoAttribution compact />}
      {q.data && <T v="small">{t('hunt.valueNote')}</T>}
      {q.data && visible.length === 0 && <T v="body">{t('hunt.empty')}</T>}

      <View style={{ gap: 14 }}>
        {visible.map((v) => (
          <VillainRow key={v.id} v={v} lang={lang} />
        ))}
      </View>

      {hidden.length > 0 && (
        <View style={{ gap: 8, marginTop: 8 }}>
          <T v="kicker">{t('hunt.hiddenTitle')}</T>
          <T v="small">{t('hunt.hiddenBody')}</T>
          {hidden.map((v) => (
            <View key={v.id} style={[s.hiddenRow, { borderColor: c.line }]}>
              <T v="mono">{v.token.symbol}</T>
              <T v="small" style={{ flex: 1, textAlign: 'right' }}>{v.reasons.join(', ')}</T>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  )
}

function VillainRow({ v, lang }: { v: Villain; lang: string }) {
  const { c } = useTheme()
  const { t } = useI18n()
  return (
    <Pressable onPress={() => openDuel(v)} accessibilityRole="button" accessibilityLabel={`${v.token.symbol}, ${t(`arch.${v.archetype}`)}`}>
      {({ pressed }) => (
        <Card style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 }, pressed && { transform: [{ translateX: 3 }, { translateY: 3 }], boxShadow: 'none' }]}>
          <View style={[s.artBox, { backgroundColor: c.paper2, borderColor: c.ink }]}>
            <Image source={ART[v.archetype]} style={{ width: 54, height: 54 }} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Row style={{ gap: 6 }}>
              <TokenLogo v={v} size={18} />
              <T v="title" numberOfLines={1} style={{ flexShrink: 1 }}>{v.token.symbol}</T>
            </Row>
            <T v="kicker" color={c.signal}>{t(`arch.${v.archetype}`)}</T>
            <T v="small" numberOfLines={1}>
              {t('card.attack', { s: (v.stats.attackMs / 1000).toFixed(1) })} · {t('card.hp', { n: v.stats.hp })}
              {v.stats.minions > 0 ? ` · ${t(v.stats.minions === 1 ? 'card.helper' : 'card.helpers', { n: v.stats.minions })}` : ''}
            </T>
          </View>
          <View style={{ alignItems: 'flex-end', gap: 2 }}>
            <Text style={{ fontFamily: FONT.display, fontSize: 18, color: c.ink }}>{formatUsd(v.prize.perCatchUsd, lang)}</Text>
            <T v="small">{t('card.guest', { amount: formatUsd(v.prize.guestPerCatchUsd, lang) })}</T>
          </View>
        </Card>
      )}
    </Pressable>
  )
}

export function TokenLogo({ v, size }: { v: Villain; size: number }) {
  const { c } = useTheme()
  const [broken, setBroken] = useState(false)
  if (!v.token.image || broken) {
    return (
      <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: c.gold, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontFamily: FONT.monoBold, fontSize: size * 0.32, color: c.night }}>{v.token.symbol.slice(0, 4)}</Text>
      </View>
    )
  }
  return <Image source={{ uri: v.token.image }} onError={() => setBroken(true)} style={{ width: size, height: size, borderRadius: size / 2 }} />
}

// Coins float in the arena and lean with the phone, like the landing page demo.
function Coins({ villains, w, h, active }: { villains: Villain[]; w: number; h: number; active: boolean }) {
  const tilt = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  useEffect(() => {
    if (!active) return
    Accelerometer.setUpdateInterval(80)
    const sub = Accelerometer.addListener(({ x, y }) => {
      const cx = Math.max(-1, Math.min(1, x))
      const cy = Math.max(-1, Math.min(1, y + 0.55))
      Animated.timing(tilt, { toValue: { x: cx * -16, y: cy * 12 }, duration: 120, useNativeDriver: true }).start()
    })
    return () => sub.remove()
  }, [active, tilt])
  return (
    <Animated.View style={[StyleSheet.absoluteFill, { transform: tilt.getTranslateTransform() }]} pointerEvents="box-none">
      {villains.slice(0, SLOTS.length).map((v, i) => (
        <FloatingCoin key={v.id} v={v} slot={SLOTS[i]} w={w} h={h} />
      ))}
    </Animated.View>
  )
}

function FloatingCoin({ v, slot, w, h }: { v: Villain; slot: (typeof SLOTS)[number]; w: number; h: number }) {
  const { c } = useTheme()
  const { t } = useI18n()
  const bob = useRef(new Animated.Value(0)).current
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 1700, useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 1700, useNativeDriver: true }),
      ]),
    )
    const id = setTimeout(() => loop.start(), slot.d)
    return () => {
      clearTimeout(id)
      loop.stop()
    }
  }, [bob, slot.d])
  const translateY = bob.interpolate({ inputRange: [0, 1], outputRange: [6, -8] })
  const rotate = bob.interpolate({ inputRange: [0, 1], outputRange: ['-6deg', '5deg'] })
  return (
    <Animated.View style={{ position: 'absolute', left: slot.x * w, top: slot.y * h, transform: [{ translateY }, { rotate }] }}>
      <Pressable
        onPress={() => openDuel(v)}
        accessibilityRole="button"
        accessibilityLabel={`${v.token.symbol}: ${t(`arch.${v.archetype}`)}`}
        style={[s.coin, { width: slot.s, height: slot.s, borderRadius: slot.s / 2, borderColor: c.night }]}
      >
        <TokenLogo v={v} size={slot.s - 6} />
      </Pressable>
    </Animated.View>
  )
}

function Blink({ text }: { text: string }) {
  const o = useRef(new Animated.Value(1)).current
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(o, { toValue: 0.25, duration: 800, useNativeDriver: true }),
        Animated.timing(o, { toValue: 1, duration: 800, useNativeDriver: true }),
      ]),
    )
    loop.start()
    return () => loop.stop()
  }, [o])
  return (
    <Animated.Text style={[s.blink, { opacity: o }]} pointerEvents="none">
      {text}
    </Animated.Text>
  )
}

// Corner brackets of a camera viewfinder.
function Finder() {
  const corner = { position: 'absolute' as const, width: 26, height: 26, borderColor: 'rgba(242,236,223,0.75)' }
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[corner, { left: 14, top: 58, borderLeftWidth: 2, borderTopWidth: 2 }]} />
      <View style={[corner, { right: 14, top: 58, borderRightWidth: 2, borderTopWidth: 2 }]} />
      <View style={[corner, { left: 14, bottom: 14, borderLeftWidth: 2, borderBottomWidth: 2 }]} />
      <View style={[corner, { right: 14, bottom: 14, borderRightWidth: 2, borderBottomWidth: 2 }]} />
    </View>
  )
}

const s = StyleSheet.create({
  arena: { borderWidth: 3, borderRadius: 24, overflow: 'hidden', backgroundColor: '#2a2620' },
  hud: { position: 'absolute', left: 14, top: 14, right: 14, flexDirection: 'row' },
  coin: { borderWidth: 3, backgroundColor: '#f2ecdf', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '3px 4px 0px 0px rgba(22,18,14,0.55)' },
  blink: { position: 'absolute', bottom: 22, left: 0, right: 0, textAlign: 'center', color: '#f2ecdf', fontFamily: FONT.monoBold, fontSize: 12 },
  toggle: { position: 'absolute', right: 14, top: 12, flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 2, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  artBox: { width: 64, height: 64, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  hiddenRow: { flexDirection: 'row', gap: 10, borderTopWidth: 1, paddingTop: 8, alignItems: 'center' },
})
