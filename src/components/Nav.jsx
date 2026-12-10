import { useEffect, useRef, useState } from 'react'
import { gsap, goTo } from '../lib/motion'
import { profile } from '../data'

const links = [['About', '#about'], ['Work', '#work'], ['Journey', '#journey'], ['Toolbox', '#skills'], ['Milestones', '#milestones']]

export default function Nav({ ready }) {
  const ref = useRef(null)
  const burgerRef = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (ready && ref.current) gsap.from(ref.current, { y: -80, opacity: 0, duration: 1.1, delay: 0.3 })
  }, [ready])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        burgerRef.current?.focus()
      }
    }
    const onPointerDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 761px)')
    const onBreakpointChange = (event) => { if (event.matches) setOpen(false) }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener?.('change', onBreakpointChange)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener?.('change', onBreakpointChange)
    }
  }, [open])

  const go = (event, hash) => {
    event.preventDefault()
    setOpen(false)
    goTo(hash)
  }

  return (
    <header className={`nav ${open ? 'is-open' : ''}`} ref={ref}>
      <a href="#top" className="nav-brand" onClick={(event) => go(event, '#top')}>
        <img src={profile.avatar} alt="" />
        <span>{profile.name.toLowerCase()}<em>.</em></span>
      </a>
      <nav className="nav-links" aria-label="Primary">
        {links.map(([label, hash]) => <a key={hash} href={hash} onClick={(event) => go(event, hash)}>{label}</a>)}
      </nav>
      <a href="#contact" className="btn btn-coral nav-cta" onClick={(event) => go(event, '#contact')}>Let’s chat <span>✦</span></a>
      <button
        ref={burgerRef}
        type="button"
        className="nav-burger"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      >
        <i /><i />
      </button>
      <nav className="nav-sheet" id="mobile-navigation" aria-label="Mobile" aria-hidden={!open} inert={!open}>
        {links.concat([['Contact', '#contact']]).map(([label, hash]) => (
          <a key={hash} href={hash} onClick={(event) => go(event, hash)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
