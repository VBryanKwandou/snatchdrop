import { createMMKV } from 'react-native-mmkv'

// Small local settings: theme, language and the catch counter.
export const storage = createMMKV({ id: 'snatchdrop' })

export const readString = (key: string) => storage.getString(key) ?? null
export const writeString = (key: string, value: string) => storage.set(key, value)
export const readNumber = (key: string) => storage.getNumber(key) ?? 0
export const writeNumber = (key: string, value: number) => storage.set(key, value)
