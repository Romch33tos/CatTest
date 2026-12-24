import { useEffect, useState } from 'react'

const PAWS = ['🐾', '🐾', '🐾', '🐈', '🐾', '🧡']

export default function Confetti({ trigger }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    if (!trigger) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    const generated = Array.from({ length: 18 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      symbol: PAWS[i % PAWS.length],
      left: Math.random() * 100,
      duration: 2.6 + Math.random() * 2,
      delay: Math.random() * 0.7,
      size: 16 + Math.random() * 14,
    }))
    setItems(generated)

    const timeout = setTimeout(() => setItems([]), 6500)
    return () => clearTimeout(timeout)
  }, [trigger])

  if (items.length === 0) return null

  return (
    <>
      {items.map((it) => (
        <span
          key={it.id}
          className="confetti-paw"
          aria-hidden="true"
          style={{
            left: `${it.left}vw`,
            fontSize: `${it.size}px`,
            animationName: 'pawFall',
            animationDuration: `${it.duration}s`,
            animationDelay: `${it.delay}s`,
            animationTimingFunction: 'linear',
            animationFillMode: 'forwards',
          }}
        >
          {it.symbol}
        </span>
      ))}
    </>
  )
}
