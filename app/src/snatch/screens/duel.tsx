import Ionicons from '@expo/vector-icons/Ionicons'
import { getBase64Decoder, getBase64Encoder, getTransactionDecoder, getTransactionEncoder } from '@solana/kit'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useMobileWallet } from '@wallet-ui/react-native-kit'
import * as Haptics from 'expo-haptics'
import { router } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { Animated, Easing, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { buildClaim, getVillains, startDuel, submitClaim } from '../api'
import { explorerTx } from '../config'
import { WINDUP_MS, dodge, startFight, strike, tap, type Fight } from '../duel'
import { formatUsd, useI18n } from '../i18n'
import { readNumber, writeNumber } from '../storage'
import { BRAND, FONT, hardShadow, useTheme } from '../theme'
import type { Villain } from '../types'
import { ART, Bar, Btn, Card, Row, T, short, walletError } from '../ui'
import { TokenLogo } from './hunt'
import { GeckoAttribution } from '../components/GeckoAttribution'

type Claim =
  | { state: 'idle' }
  | { state: 'signing' }
  | { state: 'sending' }
  | { state: 'done'; sig: string; amount: number }
  | { state: 'error'; msg: string }

const TICKET_FRESH_MS = 10 * 60_000

export function DuelScreen({ id }: { id: string }) {
  const { c } = useTheme()
  const { t, lang } = useI18n()
  const insets = useSafeAreaInsets()
  const wallet = useMobileWallet()
  const account = wallet.account
  const qc = useQueryClient()
  const villains = useQuery({ queryKey: ['villains'], queryFn: getVillains })
  const v = villains.data?.villains.find((x) => x.id === id)
  // The server signs a ticket that freezes this guard's stats and prize for this wallet.
  const ticket = useQuery({
    queryKey: ['ticket', id, account?.address],
    queryFn: () => startDuel(String(account?.address), id),
    enabled: !!account && !!v && !v.hidden,
    staleTime: Infinity,
    gcTime: 15 * 60_000,
    retry: 0,
  })
  const [fight, setFight] = useState<Fight | null>(null)
  const [claim, setClaim] = useState<Claim>({ state: 'idle' })
  const [connectError, setConnectError] = useState<string | null>(null)

  async function connect() {
    setConnectError(null)
    try {
      await wallet.connect()
    } catch (e) {
      setConnectError(walletError(e, t))
    }
  }

  async function begin() {
    if (!v) return
    if (ticket.data && Date.now() - ticket.dataUpdatedAt > TICKET_FRESH_MS) await ticket.refetch()
    setClaim({ state: 'idle' })
    setFight(startFight(v))
  }

  async function doClaim() {
    if (!account || !ticket.data || !fight) return
    try {
      setClaim({ state: 'signing' })
      const built = await buildClaim(ticket.data.ticket, account.address, {
        won: true,
        hits: fight.hits,
        durationMs: fight.endedAt - fight.startedAt,
      })
      // The treasury already signed as fee payer; the wallet adds the player's signature.
      const tx = getTransactionDecoder().decode(getBase64Encoder().encode(built.tx))
      const signed = await wallet.signTransactions(tx)
      setClaim({ state: 'sending' })
      const res = await submitClaim(getBase64Decoder().decode(getTransactionEncoder().encode(signed)))
      writeNumber('caught', readNumber('caught') + 1)
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      setClaim({ state: 'done', sig: res.signature, amount: built.amountUi })
      void qc.invalidateQueries({ queryKey: ['stats'] })
    } catch (e) {
      setClaim({ state: 'error', msg: walletError(e, t) })
    }
  }

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'))

  if (!v) {
    return (
      <View style={[s.fill, { backgroundColor: c.paper, paddingTop: insets.top + 16, paddingHorizontal: 20, gap: 16 }]}>
        <CloseButton onPress={close} />
        <T v="body">{villains.isLoading ? t('hunt.loading') : t('duel.gone')}</T>
      </View>
    )
  }

  if (fight && fight.phase === 'fight') return <Arena fight={fight} setFight={setFight} onQuit={() => setFight(null)} />

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.paper }} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 28, paddingHorizontal: 18, gap: 16 }}>
      <CloseButton onPress={close} />
      {fight?.phase === 'won' ? (
        <Won v={v} fight={fight} claim={claim} hasTicket={!!ticket.data} prize={ticket.data?.prizeUsd ?? null} onClaim={() => void doClaim()} onAgain={() => void begin()} onClose={close} />
      ) : fight?.phase === 'lost' ? (
        <Lost v={v} onAgain={() => void begin()} onClose={close} />
      ) : (
        <>
          <Intro v={v} />
          <Card style={{ gap: 10 }}>
            {!account ? (
              <>
                <T v="body">{t('duel.practice')}</T>
                <Btn kind="ghost" label={t('duel.connect')} onPress={() => void connect()} icon={<Ionicons name="wallet-outline" size={18} color={c.ink} />} />
                {connectError && <T v="small" color={c.brick}>{connectError}</T>}
              </>
            ) : ticket.isLoading ? (
              <T v="body">{t('duel.locking')}</T>
            ) : ticket.isError ? (
              <>
                <T v="body" color={c.brick}>{(ticket.error as Error).message}</T>
                <T v="small">{t('duel.practice')}</T>
              </>
            ) : ticket.data ? (
              <>
                <T v="kicker">{t('duel.locked')}</T>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T v="mono">{ticket.data.seeker ? t('duel.seekerPrize') : t('duel.guestPrize')}</T>
                  <Text style={{ fontFamily: FONT.display, fontSize: 24, color: c.ink }}>{formatUsd(ticket.data.prizeUsd, lang)}</Text>
                </Row>
                <T v="small">{short(account.address, 6)}</T>
                <T v="small">{t('me.devnet')}</T>
              </>
            ) : null}
          </Card>
          <Btn label={t('duel.start')} onPress={() => void begin()} icon={<Ionicons name="flash" size={18} color={BRAND.night} />} />
        </>
      )}
    </ScrollView>
  )
}

function CloseButton({ onPress }: { onPress: () => void }) {
  const { c } = useTheme()
  const { t } = useI18n()
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={t('duel.back')} style={[s.close, { borderColor: c.ink, backgroundColor: c.card }]}>
      <Ionicons name="arrow-back" size={20} color={c.ink} />
    </Pressable>
  )
}

function Intro({ v }: { v: Villain }) {
  const { c } = useTheme()
  const { t, lang } = useI18n()
  const skills: string[] = []
  if (v.stats.minions > 0) skills.push(t('duel.skill.helpers'))
  if (v.stats.dump) skills.push(t('duel.skill.dump'))
  if (v.stats.freeze) skills.push(t('duel.skill.freeze'))
  if (v.stats.mint) skills.push(t('duel.skill.mint'))
  if (v.stats.newPool) skills.push(t('duel.skill.fresh'))
  if (!skills.length) skills.push(t('duel.skill.none'))
  return (
    <View style={{ gap: 14 }}>
      <View style={[s.stage, { borderColor: c.ink, backgroundColor: BRAND.room }, hardShadow(c.ink, 6, 6)]}>
        <Image source={ART[v.archetype]} style={{ width: 210, height: 210 }} />
        <View style={[s.badge, { borderColor: BRAND.night }]}>
          <TokenLogo v={v} size={46} />
        </View>
      </View>
      <View style={{ gap: 4 }}>
        <T v="kicker" color={c.signal}>{t(`arch.${v.archetype}`)}</T>
        <T v="display">{v.token.symbol}</T>
        <T v="body">{t(`archd.${v.archetype}`)}</T>
      </View>
      <Row style={{ flexWrap: 'wrap', gap: 8 }}>
        <Stat label={t('card.attack', { s: (v.stats.attackMs / 1000).toFixed(1) })} />
        <Stat label={t('card.hp', { n: v.stats.hp })} />
        {v.stats.minions > 0 && <Stat label={t(v.stats.minions === 1 ? 'card.helper' : 'card.helpers', { n: v.stats.minions })} />}
        <Stat label={t('card.prize', { amount: formatUsd(v.prize.perCatchUsd, lang) })} />
      </Row>
      <View style={{ gap: 6 }}>
        <T v="kicker">{t('duel.skills')}</T>
        {skills.map((line) => (
          <Row key={line} style={{ alignItems: 'flex-start', gap: 8 }}>
            <View style={{ width: 8, height: 8, marginTop: 6, backgroundColor: c.signal, transform: [{ rotate: '45deg' }] }} />
            <T v="body" style={{ flex: 1 }}>{line}</T>
          </Row>
        ))}
      </View>
      <GeckoAttribution compact />
    </View>
  )
}

function Stat({ label }: { label: string }) {
  const { c } = useTheme()
  return (
    <View style={{ borderWidth: 2, borderColor: c.ink, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, backgroundColor: c.paper2 }}>
      <T v="mono">{label}</T>
    </View>
  )
}

type Float = { id: number; x: number; y: number; text: string }

// The fight itself: tap the guard, survive its swings.
function Arena({ fight, setFight, onQuit }: { fight: Fight; setFight: React.Dispatch<React.SetStateAction<Fight | null>>; onQuit: () => void }) {
  const { t } = useI18n()
  const insets = useSafeAreaInsets()
  const v = fight.v
  const [floats, setFloats] = useState<Float[]>([])
  const seq = useRef(0)
  const flash = useRef(new Animated.Value(0)).current
  const squash = useRef(new Animated.Value(1)).current
  const wind = useRef(new Animated.Value(0)).current

  // The guard's rhythm: pause for attackMs, wind up, strike. Repeats until someone drops.
  const { attackMs } = v.stats
  useEffect(() => {
    let alive = true
    let a: ReturnType<typeof setTimeout>
    let b: ReturnType<typeof setTimeout>
    const cycle = () => {
      a = setTimeout(() => {
        if (!alive) return
        setFight((f) => (f && f.phase === 'fight' ? { ...f, winding: true } : f))
        Animated.timing(wind, { toValue: 1, duration: WINDUP_MS, easing: Easing.in(Easing.quad), useNativeDriver: true }).start()
        b = setTimeout(() => {
          if (!alive) return
          setFight((f) => (f ? strike(f, Date.now()) : f))
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)
          flash.setValue(1)
          Animated.timing(flash, { toValue: 0, duration: 320, useNativeDriver: true }).start()
          Animated.spring(wind, { toValue: 0, useNativeDriver: true, speed: 30 }).start()
          cycle()
        }, WINDUP_MS)
      }, attackMs)
    }
    cycle()
    return () => {
      alive = false
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [attackMs, fight.startedAt, setFight, flash, wind])

  useEffect(() => {
    if (!fight.note) return
    const id = setTimeout(() => setFight((f) => (f ? { ...f, note: null } : f)), 1400)
    return () => clearTimeout(id)
  }, [fight.note, setFight])

  // A touch is a hit; dragging the same touch far enough is a dodge.
  const touch = useRef<{ x: number; y: number } | null>(null)
  const slide = useRef(new Animated.Value(0)).current
  function onGrant(e: GestureResponderEvent) {
    touch.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY }
    hit(e)
  }
  function onMove(e: GestureResponderEvent) {
    const st = touch.current
    if (!st) return
    const dx = e.nativeEvent.pageX - st.x
    if (Math.hypot(dx, e.nativeEvent.pageY - st.y) < 48) return
    touch.current = null
    setFight((f) => (f ? dodge(f) : f))
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
    slide.setValue(dx > 0 ? 1 : -1)
    Animated.spring(slide, { toValue: 0, useNativeDriver: true, speed: 14, bounciness: 6 }).start()
  }

  function hit(e: GestureResponderEvent) {
    const now = Date.now()
    const frozen = now < fight.frozenUntil
    setFight((f) => (f ? tap(f, now) : f))
    const id = ++seq.current
    const { locationX, locationY } = e.nativeEvent
    setFloats((list) => [...list.slice(-8), { id, x: locationX, y: locationY, text: frozen ? '0' : '−10' }])
    if (!frozen) {
      void Haptics.selectionAsync()
      squash.setValue(0.88)
      Animated.spring(squash, { toValue: 1, useNativeDriver: true, speed: 40, bounciness: 12 }).start()
    }
  }

  const guardPct = (fight.guard / v.stats.hp) * 100
  const helpersLeft = fight.minions.filter((h) => h > 0).length
  const target = fight.minions.findIndex((h) => h > 0)
  const frozen = Date.now() < fight.frozenUntil
  const scale = Animated.multiply(squash, wind.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] }))

  return (
    <View style={[s.fill, { backgroundColor: BRAND.room }]}>
      <Image source={require('../../../assets/images/room.png')} style={[StyleSheet.absoluteFill, { opacity: 0.55 }]} resizeMode="cover" />
      <View style={{ paddingTop: insets.top + 10, paddingHorizontal: 16, gap: 6 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Text style={s.hudText}>
            {t('duel.guard')} · {v.token.symbol} · {t(`arch.${v.archetype}`)}
          </Text>
          <Pressable onPress={onQuit} accessibilityRole="button" accessibilityLabel={t('duel.back')} hitSlop={12}>
            <Ionicons name="close" size={24} color={BRAND.cream} />
          </Pressable>
        </Row>
        <Bar pct={guardPct} color={BRAND.signal} label={t('duel.guard')} />
        {v.stats.minions > 0 && <Text style={s.hudText}>{t('duel.helpers')}: {helpersLeft}</Text>}
        <Text style={s.hudText}>{t('duel.you')}</Text>
        <Bar pct={fight.me} color={BRAND.mint} label={t('duel.you')} />
      </View>

      <View
        style={s.fill}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={onGrant}
        onResponderMove={onMove}
        onResponderRelease={() => (touch.current = null)}
        onResponderTerminate={() => (touch.current = null)}
        accessible
        accessibilityRole="button"
        accessibilityLabel={t('duel.guard')}
        accessibilityHint={t('duel.hint2', { s: (attackMs / 1000).toFixed(1) })}
      >
        <View style={[s.fill, { alignItems: 'center', justifyContent: 'center' }]} pointerEvents="none">
          <Animated.View style={{ transform: [{ translateX: slide.interpolate({ inputRange: [-1, 1], outputRange: [-70, 70] }) }, { scale }] }}>
            <Image source={ART[v.archetype]} style={{ width: 250, height: 250 }} />
            <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: BRAND.signal, borderRadius: 125, opacity: wind.interpolate({ inputRange: [0, 1], outputRange: [0, 0.28] }) }]} />
          </Animated.View>
          {v.stats.minions > 0 && (
            <Row style={{ gap: 6, marginTop: 8 }}>
              {fight.minions.map((hp, i) => (
                <Image key={i} source={ART.minion} style={{ width: 52, height: 52, opacity: hp <= 0 ? 0.2 : 1, transform: [{ scale: i === target ? 1.15 : 1 }] }} />
              ))}
            </Row>
          )}
          <Text style={[s.hint, frozen && { color: BRAND.ice }, fight.winding && !fight.dodged && { color: BRAND.gold }]}>
            {fight.note ? t(fight.note) : fight.winding ? t('duel.swipe') : t('duel.hint2', { s: (attackMs / 1000).toFixed(1) })}
          </Text>
        </View>
        {floats.map((d) => (
          <Damage key={d.id} f={d} onDone={() => setFloats((list) => list.filter((x) => x.id !== d.id))} />
        ))}
      </View>

      {frozen && <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(143,216,255,0.22)' }]} pointerEvents="none" />}
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: BRAND.brick, opacity: flash.interpolate({ inputRange: [0, 1], outputRange: [0, 0.45] }) }]} pointerEvents="none" />
    </View>
  )
}

function Damage({ f, onDone }: { f: Float; onDone: () => void }) {
  const p = useRef(new Animated.Value(0)).current
  const done = useRef(onDone)
  done.current = onDone
  useEffect(() => {
    Animated.timing(p, { toValue: 1, duration: 650, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => done.current())
  }, [p])
  return (
    <Animated.Text
      pointerEvents="none"
      style={[
        s.dmg,
        {
          left: f.x - 20,
          top: f.y - 24,
          opacity: p.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] }),
          transform: [{ translateY: p.interpolate({ inputRange: [0, 1], outputRange: [0, -46] }) }],
        },
      ]}
    >
      {f.text}
    </Animated.Text>
  )
}

const CONFETTI = [BRAND.signal, BRAND.gold, BRAND.mint, BRAND.cobalt, BRAND.cream, BRAND.ice]

function Confetti() {
  const p = useRef(new Animated.Value(0)).current
  useEffect(() => {
    Animated.timing(p, { toValue: 1, duration: 1100, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start()
  }, [p])
  return (
    <View style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]} pointerEvents="none">
      {Array.from({ length: 18 }, (_, i) => {
        const dx = Math.cos(i * 0.52) * (90 + (i % 3) * 40)
        const dy = Math.sin(i * 0.52) * (90 + (i % 4) * 30) - 40
        return (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              width: 10,
              height: 14,
              backgroundColor: CONFETTI[i % CONFETTI.length],
              borderWidth: 1.5,
              borderColor: BRAND.night,
              opacity: p.interpolate({ inputRange: [0, 0.8, 1], outputRange: [1, 1, 0] }),
              transform: [
                { translateX: p.interpolate({ inputRange: [0, 1], outputRange: [0, dx] }) },
                { translateY: p.interpolate({ inputRange: [0, 1], outputRange: [0, dy] }) },
                { rotate: p.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${i * 47}deg`] }) },
              ],
            }}
          />
        )
      })}
    </View>
  )
}

function Won({
  v,
  fight,
  claim,
  hasTicket,
  prize,
  onClaim,
  onAgain,
  onClose,
}: {
  v: Villain
  fight: Fight
  claim: Claim
  hasTicket: boolean
  prize: number | null
  onClaim: () => void
  onAgain: () => void
  onClose: () => void
}) {
  const { c } = useTheme()
  const { t, lang } = useI18n()
  const seconds = ((fight.endedAt - fight.startedAt) / 1000).toFixed(1)
  return (
    <View style={{ gap: 16 }}>
      <View style={[s.stage, { borderColor: c.ink, backgroundColor: BRAND.gold }, hardShadow(c.ink, 6, 6)]}>
        <TokenLogo v={v} size={120} />
        <Confetti />
      </View>
      <View style={{ gap: 4 }}>
        <T v="kicker" color={c.signal}>
          {v.token.symbol} · {t('duel.stats', { hits: fight.hits, s: seconds })}
        </T>
        <T v="display">{claim.state === 'done' ? t('duel.claimed') : t('duel.win')}</T>
      </View>
      {claim.state === 'done' ? (
        <>
          <T v="body">{t('duel.claimedBody', { amount: claim.amount, sig: short(claim.sig, 6) })}</T>
          <Btn kind="ghost" label={t('duel.explorer')} onPress={() => void Linking.openURL(explorerTx(claim.sig))} icon={<Ionicons name="open-outline" size={18} color={c.ink} />} />
          <Btn label={t('duel.back')} onPress={onClose} />
        </>
      ) : hasTicket && prize != null ? (
        <>
          <T v="body">{t('duel.winBody', { amount: formatUsd(prize, lang) })}</T>
          <T v="small">{t('me.devnet')}</T>
          {claim.state === 'error' && <T v="small" color={c.brick}>{claim.msg}</T>}
          <Btn
            label={claim.state === 'signing' ? t('duel.signing') : claim.state === 'sending' ? t('duel.sending') : t('duel.claim')}
            busy={claim.state === 'signing' || claim.state === 'sending'}
            onPress={onClaim}
            icon={claim.state === 'idle' || claim.state === 'error' ? <Ionicons name="create-outline" size={18} color={BRAND.night} /> : undefined}
          />
          <Btn kind="ghost" label={t('duel.another')} onPress={onClose} disabled={claim.state === 'signing' || claim.state === 'sending'} />
        </>
      ) : (
        <>
          <T v="body">{t('duel.winPractice')}</T>
          <Btn label={t('duel.again')} onPress={onAgain} />
          <Btn kind="ghost" label={t('duel.another')} onPress={onClose} />
        </>
      )}
      <GeckoAttribution compact />
    </View>
  )
}

function Lost({ v, onAgain, onClose }: { v: Villain; onAgain: () => void; onClose: () => void }) {
  const { c } = useTheme()
  const { t } = useI18n()
  return (
    <View style={{ gap: 16 }}>
      <View style={[s.stage, { borderColor: c.ink, backgroundColor: BRAND.room }, hardShadow(c.ink, 6, 6)]}>
        <Image source={ART[v.archetype]} style={{ width: 210, height: 210, transform: [{ rotate: '-8deg' }] }} />
      </View>
      <T v="display">{t('duel.lose')}</T>
      <Btn label={t('duel.again')} onPress={onAgain} />
      <Btn kind="ghost" label={t('duel.another')} onPress={onClose} />
    </View>
  )
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  close: { width: 44, height: 44, borderRadius: 12, borderWidth: 2.5, alignItems: 'center', justifyContent: 'center' },
  stage: { height: 260, borderWidth: 3, borderRadius: 24, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  badge: { position: 'absolute', right: 16, bottom: 16, borderWidth: 3, borderRadius: 30, padding: 4, backgroundColor: BRAND.cream },
  hudText: { color: BRAND.cream, fontFamily: FONT.monoBold, fontSize: 12 },
  hint: { marginTop: 18, color: BRAND.cream, fontFamily: FONT.monoBold, fontSize: 13, textAlign: 'center', paddingHorizontal: 24 },
  dmg: { position: 'absolute', fontFamily: FONT.display, fontSize: 24, color: '#ffffff', textShadowColor: BRAND.night, textShadowOffset: { width: 2, height: 2 }, textShadowRadius: 0 },
})
