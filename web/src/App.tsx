import { useEffect, useState } from 'react'
import { Apk, Faq, Footer, Sponsor, VideoSection } from './components/Closing'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { How } from './components/How'
import { Problem } from './components/Problem'
import { Proof } from './components/Proof'
import { Rules } from './components/Rules'
import { Safe } from './components/Safe'
import { SeekerCheck } from './components/SeekerCheck'
import { Ticker } from './components/Ticker'
import { Villains } from './components/Villains'
import { loadVillains } from './lib/api'
import type { VillainsResponse } from './lib/types'
import { useReveal } from './lib/useReveal'

export default function App() {
  const [data, setData] = useState<VillainsResponse | null>(null)
  const [error, setError] = useState(false)
  useReveal()

  useEffect(() => {
    loadVillains().then(setData).catch(() => setError(true))
  }, [])

  const list = data?.villains ?? null
  return (
    <>
      <Header />
      <main id="main">
        <Safe name="hero"><Hero villains={list} /></Safe>
        <Safe name="ticker"><Ticker villains={list} /></Safe>
        <Safe name="problem"><Problem /></Safe>
        <Safe name="how"><How /></Safe>
        <Safe name="video"><VideoSection /></Safe>
        <Safe name="villains"><Villains data={data} error={error} /></Safe>
        <Safe name="rules"><Rules /></Safe>
        <Safe name="check"><SeekerCheck /></Safe>
        <Safe name="proof"><Proof /></Safe>
        <Safe name="apk"><Apk /></Safe>
        <Safe name="sponsor"><Sponsor /></Safe>
        <Safe name="faq"><Faq /></Safe>
      </main>
      <Footer />
    </>
  )
}
