import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'

const BASE = import.meta.env.BASE_URL
const TOTAL = 240
const INITIAL_FRAME = 109
const CENTER_START = 95
const CENTER_END = 124

// The avatar keeps its original pointer-driven frame mapping, but frames are
// now loaded progressively instead of creating 240 network requests at once.
const RANGES = {
  left: [0, 34],
  up: [35, 74],
  center: [95, 124],
  right: [125, 154],
  down: [155, 199],
}

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
const lerp = (a, b, t) => a + (b - a) * t
const idle = (callback) => ('requestIdleCallback' in window
  ? window.requestIdleCallback(callback, { timeout: 1200 })
  : window.setTimeout(callback, 80))
const cancelIdle = (id) => ('cancelIdleCallback' in window
  ? window.cancelIdleCallback(id)
  : window.clearTimeout(id))

export default function LookAt({ className = '', label = 'Om Pandey avatar' }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({ current: INITIAL_FRAME, target: INITIAL_FRAME, drawn: -1 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    let alive = true
    let idleId = null
    let nextBackgroundFrame = CENTER_START
    const images = new Array(TOTAL)
    const pending = new Set()
    const ctx = canvas.getContext('2d', { alpha: false })
    const state = stateRef.current

    const draw = (index) => {
      if (!alive) return
      const image = images[index]
      if (!image?.complete || !image.naturalWidth || state.drawn === index) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const rect = canvas.getBoundingClientRect()
      const widthPx = Math.max(1, Math.round(rect.width * dpr))
      const heightPx = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== widthPx || canvas.height !== heightPx) {
        canvas.width = widthPx
        canvas.height = heightPx
      }
      const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight)
      const drawWidth = image.naturalWidth * scale
      const drawHeight = image.naturalHeight * scale
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(image, (canvas.width - drawWidth) / 2, (canvas.height - drawHeight) / 2, drawWidth, drawHeight)
      state.drawn = index
    }

    const loadFrame = (index, priority = 'low') => {
      if (!alive || index < 0 || index >= TOTAL || images[index] || pending.has(index)) return
      pending.add(index)
      const image = new Image()
      image.decoding = 'async'
      image.fetchPriority = priority
      image.onload = () => {
        pending.delete(index)
        if (!alive) return
        // Draw the requested frame as soon as it becomes available.
        if (index === clamp(Math.round(state.current), 0, TOTAL - 1)) draw(index)
      }
      image.onerror = () => pending.delete(index)
      image.src = `${BASE}img/hero-frames/frame_${String(index + 1).padStart(4, '0')}.jpg`
      images[index] = image
    }

    // Show a stable face immediately; then warm the nearby frames for smooth motion.
    loadFrame(INITIAL_FRAME, 'high')
    loadFrame(INITIAL_FRAME - 1)
    loadFrame(INITIAL_FRAME + 1)

    const resize = () => {
      state.drawn = -1
      const current = clamp(Math.round(state.current), 0, TOTAL - 1)
      if (images[current]?.complete) draw(current)
      else draw(INITIAL_FRAME)
    }
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    observer?.observe(canvas)
    window.addEventListener('resize', resize, { passive: true })
    resize()

    const getTargetFrame = (event) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return INITIAL_FRAME
      const nx = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1)
      const ny = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1)
      if (Math.abs(nx) < 0.12 && Math.abs(ny) < 0.12) return INITIAL_FRAME
      if (Math.abs(nx) >= Math.abs(ny)) {
        const [start, end] = nx < 0 ? RANGES.left : RANGES.right
        return Math.round(lerp((start + end) / 2, nx < 0 ? start : end, Math.abs(nx)))
      }
      if (ny < 0) {
        const [start, end] = RANGES.up
        return Math.round(lerp((start + end) / 2, start, Math.abs(ny)))
      }
      const [start, end] = RANGES.down
      return Math.round(lerp((start + end) / 2, end, Math.abs(ny)))
    }

    const move = (event) => {
      state.target = getTargetFrame(event)
      const requested = clamp(Math.round(state.target), 0, TOTAL - 1)
      loadFrame(requested, 'high')
      // Warm adjacent frames to avoid visible stepping while the pointer moves.
      // Warm a small directional buffer to reduce decode stalls during fast movement.
      for (let offset = -2; offset <= 2; offset += 1) {
        if (offset !== 0) loadFrame(requested + offset, Math.abs(offset) === 1 ? 'high' : 'low')
      }
    }
    const down = (event) => {
      if (event.pointerType === 'touch') {
        canvas.setPointerCapture?.(event.pointerId)
        move(event)
      }
    }
    const up = (event) => {
      if (event.pointerType === 'touch') {
        if (canvas.hasPointerCapture?.(event.pointerId)) canvas.releasePointerCapture(event.pointerId)
        state.target = INITIAL_FRAME
      }
    }
    const leave = (event) => {
      if (event.pointerType === 'touch' || canvas.hasPointerCapture?.(event.pointerId)) return
      state.target = INITIAL_FRAME
    }
    const keyMove = (event) => {
      const directions = { ArrowLeft: RANGES.left, ArrowUp: RANGES.up, ArrowRight: RANGES.right, ArrowDown: RANGES.down }
      if (event.key === 'Escape' || event.key === 'Home') {
        event.preventDefault()
        state.target = INITIAL_FRAME
        return
      }
      const range = directions[event.key]
      if (!range) return
      event.preventDefault()
      state.target = Math.round((range[0] + range[1]) / 2)
      const requested = clamp(Math.round(state.target), 0, TOTAL - 1)
      for (let offset = -2; offset <= 2; offset += 1) loadFrame(requested + offset, Math.abs(offset) <= 1 ? 'high' : 'low')
    }
    canvas.addEventListener('pointerdown', down, { passive: true })
    canvas.addEventListener('pointermove', move, { passive: true })
    canvas.addEventListener('pointerup', up, { passive: true })
    canvas.addEventListener('pointercancel', up, { passive: true })
    canvas.addEventListener('pointerleave', leave, { passive: true })
    canvas.addEventListener('keydown', keyMove)

    const tick = () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      state.current += (state.target - state.current) * (reducedMotion ? 1 : 0.16)
      const index = clamp(Math.round(state.current), 0, TOTAL - 1)
      if (images[index]?.complete) draw(index)
      else if (!images[index]) loadFrame(index)
    }
    gsap.ticker.add(tick)

    // Only the central pose range is warmed in idle time. Other directions load on demand.
    const backgroundLoad = () => {
      if (!alive) return
      let loadedThisPass = 0
      while (nextBackgroundFrame <= CENTER_END && loadedThisPass < 3) {
        loadFrame(nextBackgroundFrame)
        nextBackgroundFrame += 1
        loadedThisPass += 1
      }
      if (nextBackgroundFrame <= CENTER_END) idleId = idle(backgroundLoad)
    }
    idleId = idle(backgroundLoad)

    return () => {
      alive = false
      gsap.ticker.remove(tick)
      if (idleId !== null) cancelIdle(idleId)
      observer?.disconnect()
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('keydown', keyMove)
      images.forEach((image) => {
        if (image) {
          image.onload = null
          image.onerror = null
          image.src = ''
        }
      })
      pending.clear()
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-label={`${label}. Move the pointer or drag on touch screens to look in the available directions. Use arrow keys when focused; press Home or Escape to reset.`} aria-keyshortcuts="ArrowLeft ArrowUp ArrowRight ArrowDown Home Escape" role="img" tabIndex={0} />
}
