import { useEffect, useState } from 'react'
import { startScroll, lenis, ScrollTrigger } from './lib/motion'
import { profile } from './data'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Journey from './components/Journey'
import Skills from './components/Skills'
import Milestones from './components/Milestones'
import Contact from './components/Contact'

const BASE = import.meta.env.BASE_URL
const load = (src) => new Promise((resolve) => {
  const image = new Image()
  image.onload = image.onerror = () => resolve()
  image.src = src
})

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    startScroll()
    const t0 = performance.now()
    let active = true
    const criticalAssets = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      load(BASE + profile.avatar),
      load(`${BASE}img/hero-frames/frame_0110.jpg`),
    ])
    // Keep the intro from getting stuck if an asset never responds.
    Promise.race([criticalAssets, new Promise((resolve) => setTimeout(resolve, 4500))])
      .then(() => {
        if (active) setTimeout(() => active && setLoaded(true), Math.max(0, 900 - (performance.now() - t0)))
      })
    return () => { active = false }
  }, [])

  const finish = () => { setReady(true); lenis?.start(); ScrollTrigger.refresh() }

  return (
    <>
      <Loader done={loaded} onFinish={finish} />
      <Nav ready={ready} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <main id="main-content" tabIndex="-1">
        <Hero ready={ready} />
        <About />
        <Work />
        <Journey />
        <Skills />
        <Milestones />
        <Contact />
      </main>
    </>
  )
}
