import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { useColorScheme } from 'react-native'

import { readString, writeString } from './storage'

// Same palette as the landing page (web/src/styles.css).
export const BRAND = {
  signal: '#ff5b24',
  gold: '#ffc233',
  cobalt: '#2c45ff',
  mint: '#19c59a',
  brick: '#b8321a',
  ice: '#8fd8ff',
  night: '#16120e',
  cream: '#f2ecdf',
  room: '#2a2620',
}

const LIGHT = { paper: '#f2ecdf', paper2: '#e8dfcc', card: '#fbf8f1', ink: '#16120e', ink2: '#5b5248', line: 'rgba(22,18,14,0.16)' }
const DARK = { paper: '#14110d', paper2: '#1d1914', card: '#211c16', ink: '#f2ecdf', ink2: '#b4aa9b', line: 'rgba(242,236,223,0.16)' }

// Display face: Archivo at weight 700, width 112, cut from the variable font (assets/fonts).
export const FONT = { display: 'ArchivoDisplay', mono: 'PlexMono', monoBold: 'PlexMonoSemi' }

export type Mode = 'system' | 'light' | 'dark'
export type Colors = typeof LIGHT & typeof BRAND

type ThemeState = { c: Colors; dark: boolean; mode: Mode; setMode: (m: Mode) => void }
const ThemeContext = createContext<ThemeState | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme()
  const [mode, setModeState] = useState<Mode>(() => (readString('theme') as Mode) || 'system')
  const dark = mode === 'dark' || (mode === 'system' && system === 'dark')
  const value = useMemo<ThemeState>(
    () => ({
      c: { ...(dark ? DARK : LIGHT), ...BRAND },
      dark,
      mode,
      setMode: (m) => {
        writeString('theme', m)
        setModeState(m)
      },
    }),
    [dark, mode],
  )
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const v = useContext(ThemeContext)
  if (!v) throw new Error('useTheme outside ThemeProvider')
  return v
}

// The hard offset shadow used across the brand.
export const hardShadow = (color: string, x = 4, y = 4) => ({ boxShadow: `${x}px ${y}px 0px 0px ${color}` })
