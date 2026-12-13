import Ionicons from '@expo/vector-icons/Ionicons'
import { useQuery } from '@tanstack/react-query'
import { useMobileWallet } from '@wallet-ui/react-native-kit'
import { useMemo, useState } from 'react'
import { FlatList, Linking, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { getSeeker } from '../api'
import { APP_VERSION, SITE } from '../config'
import { AVAILABLE, useI18n } from '../i18n'
import { FONT, useTheme, type Mode } from '../theme'
import { Btn, Card, Row, T, short, walletError } from '../ui'

export function MeScreen() {
  const { c, mode, setMode } = useTheme()
  const { t, info } = useI18n()
  const insets = useSafeAreaInsets()
  const wallet = useMobileWallet()
  const address = wallet.account?.address ? String(wallet.account.address) : null
  const seeker = useQuery({ queryKey: ['seeker', address], queryFn: () => getSeeker(String(address)), enabled: !!address })
  const [error, setError] = useState<string | null>(null)
  const [picker, setPicker] = useState(false)

  async function connect() {
    setError(null)
    try {
      await wallet.connect()
    } catch (e) {
      setError(walletError(e, t))
    }
  }

  const modes: Mode[] = ['system', 'light', 'dark']

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.paper }} contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 32, paddingHorizontal: 16, gap: 16 }}>
      <View style={{ gap: 4 }}>
        <T v="kicker">{t('me.kicker')}</T>
        <T v="display">{t('tab.me')}</T>
      </View>

      <Card style={{ gap: 10 }}>
        <T v="kicker">{t('me.wallet')}</T>
        {address ? (
          <>
            <T v="title">{short(address, 6)}</T>
            <Btn kind="ghost" label={t('me.disconnect')} onPress={() => void wallet.disconnect()} />
          </>
        ) : (
          <>
            <T v="body">{t('me.noWallet')}</T>
            <Btn label={t('me.connect')} onPress={() => void connect()} icon={<Ionicons name="wallet-outline" size={18} color={c.night} />} />
          </>
        )}
        {error && <T v="small" color={c.brick}>{error}</T>}
      </Card>

      {address && (
        <Card style={{ gap: 6 }} tone={seeker.data?.seeker ? c.mint : undefined}>
          <T v="kicker" color={seeker.data?.seeker ? c.night : undefined}>{t('me.seeker')}</T>
          <T v="body" color={seeker.data?.seeker ? c.night : undefined}>
            {seeker.isLoading
              ? t('me.checking')
              : seeker.isError
                ? (seeker.error as Error).message
                : seeker.data?.seeker
                  ? seeker.data.memberNumber
                    ? t('me.seekerYes', { n: String(seeker.data.memberNumber) })
                    : t('me.seekerYesPlain')
                  : t('me.seekerNo')}
          </T>
        </Card>
      )}

      <Card style={{ gap: 10 }}>
        <T v="kicker">{t('me.theme')}</T>
        <View style={[s.segment, { borderColor: c.ink }]}>
          {modes.map((m) => {
            const on = m === mode
            return (
              <Pressable
                key={m}
                onPress={() => setMode(m)}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                style={[s.segItem, on && { backgroundColor: c.ink }]}
              >
                <Text style={{ fontFamily: FONT.monoBold, fontSize: 13, color: on ? c.paper : c.ink }}>{t(`me.${m}`)}</Text>
              </Pressable>
            )
          })}
        </View>
        <T v="kicker" style={{ marginTop: 6 }}>{t('me.language')}</T>
        <Pressable onPress={() => setPicker(true)} accessibilityRole="button" style={[s.langBtn, { borderColor: c.ink, backgroundColor: c.paper }]}>
          <Ionicons name="language-outline" size={18} color={c.ink} />
          <View style={{ flex: 1 }}>
            <T v="mono">{info.name}</T>
            {!info.human && <T v="small">{t('me.machine')}</T>}
          </View>
          <Ionicons name="chevron-forward" size={18} color={c.ink2} />
        </Pressable>
      </Card>

      <Card style={{ gap: 12 }}>
        <T v="kicker">{t('me.more')}</T>
        <LinkLine label={t('me.site')} url={SITE} />
        <LinkLine label={t('me.privacy')} url={`${SITE}/privacy`} />
        <LinkLine label={t('me.terms')} url={`${SITE}/terms`} />
        <T v="small">{t('me.devnet')}</T>
        <T v="small">{t('me.version', { v: APP_VERSION })}</T>
      </Card>

      <LanguagePicker open={picker} onClose={() => setPicker(false)} />
    </ScrollView>
  )
}

function LinkLine({ label, url }: { label: string; url: string }) {
  const { c } = useTheme()
  return (
    <Pressable onPress={() => void Linking.openURL(url)} accessibilityRole="link">
      <Row style={{ justifyContent: 'space-between' }}>
        <T v="mono">{label}</T>
        <Ionicons name="open-outline" size={16} color={c.ink2} />
      </Row>
    </Pressable>
  )
}

function LanguagePicker({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { c } = useTheme()
  const { t, lang, setLang } = useI18n()
  const insets = useSafeAreaInsets()
  const [query, setQuery] = useState('')
  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return AVAILABLE
    return AVAILABLE.filter((l) => l.name.toLowerCase().includes(q) || l.en.toLowerCase().includes(q) || l.code.toLowerCase().startsWith(q))
  }, [query])
  return (
    <Modal visible={open} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: c.paper, paddingTop: insets.top + 12, paddingHorizontal: 16 }}>
        <Row style={{ justifyContent: 'space-between', marginBottom: 12 }}>
          <T v="title">{t('me.language')}</T>
          <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" hitSlop={12}>
            <Ionicons name="close" size={26} color={c.ink} />
          </Pressable>
        </Row>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('me.search')}
          placeholderTextColor={c.ink2}
          autoCorrect={false}
          style={[s.search, { borderColor: c.ink, color: c.ink, backgroundColor: c.card }]}
        />
        <FlatList
          data={list}
          keyExtractor={(l) => l.code}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
          renderItem={({ item }) => {
            const on = item.code === lang
            return (
              <Pressable
                onPress={() => {
                  setLang(item.code)
                  onClose()
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                style={[s.langRow, { borderColor: c.line }, on && { backgroundColor: c.gold }]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.monoBold, fontSize: 15, color: on ? c.night : c.ink }}>{item.name}</Text>
                  <Text style={{ fontFamily: FONT.mono, fontSize: 12, color: on ? c.night : c.ink2 }}>
                    {item.en}
                    {item.human ? '' : ` · ${t('me.machine')}`}
                  </Text>
                </View>
                {on && <Ionicons name="checkmark" size={20} color={c.night} />}
              </Pressable>
            )
          }}
        />
      </View>
    </Modal>
  )
}

const s = StyleSheet.create({
  segment: { flexDirection: 'row', borderWidth: 2, borderRadius: 12, overflow: 'hidden' },
  segItem: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  langBtn: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 2, borderRadius: 12, padding: 12 },
  search: { borderWidth: 2, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: FONT.mono, fontSize: 15, marginBottom: 8 },
  langRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 1, borderRadius: 8 },
})
