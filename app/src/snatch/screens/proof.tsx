import Ionicons from '@expo/vector-icons/Ionicons'
import { useQuery } from '@tanstack/react-query'
import { Linking, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { getStats } from '../api'
import { explorerAddress, explorerTx } from '../config'
import { formatNumber, timeAgo, useI18n } from '../i18n'
import { FONT, useTheme } from '../theme'
import { Card, Row, T, short } from '../ui'

// Public proof: the treasury, the prize mint and every claim, read from devnet by the API.
export function ProofScreen() {
  const { c } = useTheme()
  const { t, lang } = useI18n()
  const insets = useSafeAreaInsets()
  const q = useQuery({ queryKey: ['stats'], queryFn: getStats, refetchInterval: 30_000 })
  const d = q.data

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.paper }}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 32, paddingHorizontal: 16, gap: 16 }}
      refreshControl={<RefreshControl refreshing={q.isRefetching} onRefresh={() => void q.refetch()} tintColor={c.signal} colors={[c.signal]} />}
    >
      <View style={{ gap: 4 }}>
        <T v="kicker">{t('proof.kicker')}</T>
        <T v="display">{t('proof.title')}</T>
      </View>
      {q.isLoading && <T v="body">{t('proof.loading')}</T>}
      {q.isError && <T v="body" color={c.brick}>{(q.error as Error).message}</T>}
      {d && (
        <>
          <Row style={{ gap: 12 }}>
            <Card style={{ flex: 1, gap: 4 }} tone={c.gold}>
              <T v="kicker" color={c.night}>{t('proof.left')}</T>
              <Text style={[s.big, { color: c.night }]}>{formatNumber(Number(d.treasuryPrizeBalance), lang)}</Text>
            </Card>
            <Card style={{ flex: 1, gap: 4 }}>
              <T v="kicker">{t('proof.claims')}</T>
              <Text style={[s.big, { color: c.ink }]}>{formatNumber(d.claimsCounted, lang)}</Text>
            </Card>
          </Row>
          <Card style={{ gap: 12 }}>
            <LinkRow label={t('proof.treasury')} value={short(d.treasury, 6)} url={explorerAddress(d.treasury)} />
            <LinkRow label={t('proof.mint')} value={short(d.prizeMint, 6)} url={explorerAddress(d.prizeMint)} />
            <Row style={{ justifyContent: 'space-between' }}>
              <T v="small">{t('proof.fees')}</T>
              <T v="mono">{formatNumber(d.treasurySol, lang, 3)} SOL</T>
            </Row>
          </Card>
          <View style={{ gap: 10 }}>
            <T v="kicker">{t('proof.latest')}</T>
            {d.latest.length === 0 && <T v="body">{t('proof.none')}</T>}
            {d.latest.map((x) => {
              const [, , day, token] = x.memo.split('|')
              return (
                <Pressable key={x.signature} onPress={() => void Linking.openURL(explorerTx(x.signature))} accessibilityRole="link">
                  <View style={[s.claim, { borderColor: c.line }]}>
                    <View style={{ flex: 1, gap: 2 }}>
                      <T v="mono">{short(x.signature, 8)}</T>
                      <T v="small">
                        {day} · {short(token || '', 4)} · {timeAgo(t, x.time)}
                      </T>
                    </View>
                    <Ionicons name="open-outline" size={18} color={c.ink2} />
                  </View>
                </Pressable>
              )
            })}
          </View>
        </>
      )}
      <Pressable onPress={() => void Linking.openURL('https://www.geckoterminal.com')} accessibilityRole="link">
        <T v="small" style={{ textDecorationLine: 'underline' }}>On-chain data provided by GeckoTerminal</T>
      </Pressable>
    </ScrollView>
  )
}

function LinkRow({ label, value, url }: { label: string; value: string; url: string }) {
  const { c } = useTheme()
  return (
    <Pressable onPress={() => void Linking.openURL(url)} accessibilityRole="link" accessibilityLabel={label}>
      <Row style={{ justifyContent: 'space-between' }}>
        <T v="small">{label}</T>
        <Row style={{ gap: 6 }}>
          <T v="mono">{value}</T>
          <Ionicons name="open-outline" size={14} color={c.ink2} />
        </Row>
      </Row>
    </Pressable>
  )
}

const s = StyleSheet.create({
  big: { fontFamily: FONT.display, fontSize: 26, lineHeight: 30 },
  claim: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, paddingTop: 10 },
})
