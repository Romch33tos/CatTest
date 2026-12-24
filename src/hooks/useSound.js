import { useCallback, useEffect, useRef } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

export function useSound() {
  const [soundOn, setSoundOn] = useLocalStorage('cat-quiz:sound', true)
  const ctxRef = useRef(null)

  const ensureCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return null
      ctxRef.current = new AC()
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {})
    }
    return ctxRef.current
  }, [])

  const playMeow = useCallback(() => {
    if (!soundOn) return
    const ctx = ensureCtx()
    if (!ctx) return
    try {
      const t = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(620, t)
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.08)
      osc.frequency.exponentialRampToValueAtTime(520, t + 0.22)
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.07, t + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.26)
    } catch {
      // ignore
    }
  }, [soundOn, ensureCtx])

  const playPurr = useCallback(() => {
    if (!soundOn) return
    const ctx = ensureCtx()
    if (!ctx) return
    try {
      const t = ctx.currentTime
      const osc = ctx.createOscillator()
      const lfo = ctx.createOscillator()
      const lfoGain = ctx.createGain()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(80, t)
      lfo.type = 'sine'
      lfo.frequency.setValueAtTime(18, t)
      lfoGain.gain.setValueAtTime(10, t)
      lfo.connect(lfoGain)
      lfoGain.connect(osc.frequency)
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.05, t + 0.15)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      lfo.start(t)
      osc.stop(t + 0.95)
      lfo.stop(t + 0.95)
    } catch {
      // ignore
    }
  }, [soundOn, ensureCtx])

  const toggle = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev
      if (next) {
        setTimeout(() => playMeow(), 0)
      }
      return next
    })
  }, [setSoundOn, playMeow])

  useEffect(() => {
    return () => {
      if (ctxRef.current && ctxRef.current.close) {
        ctxRef.current.close().catch(() => {})
      }
    }
  }, [])

  return { soundOn, toggle, playMeow, playPurr }
}
