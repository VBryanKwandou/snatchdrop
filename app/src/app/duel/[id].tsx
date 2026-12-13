import { useLocalSearchParams } from 'expo-router'

import { DuelScreen } from '@/snatch/screens/duel'

export default function Duel() {
  const { id } = useLocalSearchParams<{ id: string }>()
  return <DuelScreen id={decodeURIComponent(String(id || ''))} />
}
