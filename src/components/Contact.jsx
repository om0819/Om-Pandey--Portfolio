import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, goTo } from '../lib/motion'
import Wave from './Wave'
import { profile, contactSticker } from '../data'

export default function Contact() {
  const root = useRef(null)
  const feedbackTimer = useRef(null)
  const [copyState, setCopyState] = useState('idle')

  useEffect(() => () => window.clearTimeout(feedbackTimer.current), [])

  useGSAP(() => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%' } })
    tl.from('.ct-card', { y: 80, scale: 0.94, opacity: 0, duration: 1.1 })
      .from('.ct-sticker', { yPercent: 40, rotate: 10, opacity: 0, duration: 1.1, ease: 'back.out(1.5)' }, 0.25)
      .from('.ct-bubble', { scale: 0, duration: 0.7, ease: 'back.out(3)' }, 0.9)
      .from('.ct-copy > *', { y: 30, opacity: 0, stagger: 0.08, duration: 0.9 }, 0.3)
    gsap.to('.ct-sticker', { rotate: 2, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: '50% 100%' })
  }, { scope: root })

  const copy = async () => {
    let success = false
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email)
        success = true
      } else {
        const field = document.createElement('textarea')
        field.value = profile.email
        field.setAttribute('readonly', '')
        field.style.position = 'fixed'
        field.style.opacity = '0'
        document.body.appendChild(field)
        field.select()
        success = document.execCommand('copy')
        field.remove()
      }
    } catch {
      success = false
    }
    setCopyState(success ? 'copied' : 'failed')
    window.clearTimeout(feedbackTimer.current)
    feedbackTimer.current = window.setTimeout(() => setCopyState('idle'), 2600)
  }

  return (
    <section className="contact section tint" id="contact" ref={root}>
      <Wave flip />
      <div className="wrap">
        <div className="ct-card">
          <div className="ct-copy">
            <span className="pill pill-light">Contact</span>
            <h2 className="h2">Let’s be<br />friends!</h2>
            <p>Hiring, collaborating or just want to say hi? My inbox is always open, and I usually reply within a day.</p>
            <div className="ct-mail">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" onClick={copy}>{copyState === 'copied' ? 'Copied ✓' : copyState === 'failed' ? 'Try again' : 'Copy'}</button>
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {copyState === 'copied' ? 'Email address copied to clipboard.' : copyState === 'failed' ? `Could not copy automatically. Email address: ${profile.email}` : ''}
            </p>
            <div className="ct-links">
              <a className="btn btn-white" href={`mailto:${profile.email}?subject=Hi%20Om!`}>Send an email ✉</a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
          <div className="ct-media">
            <span className="ct-bubble hand">say hi! 👋</span>
            <img className="ct-sticker" src={contactSticker} alt="Om smiling" loading="lazy" />
          </div>
        </div>
        <footer className="foot">
          <span>© {new Date().getFullYear()} {profile.full}</span>
          <button type="button" onClick={() => goTo('#top')}>Back to top ↑</button>
        </footer>
      </div>
    </section>
  )
}
