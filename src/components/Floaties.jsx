import { useEffect, useState } from 'react'

const SYMBOLS = ['🐾', '🧡', '🐾', '🤍', '🐾', '💜']

export default function Floaties() {
  const [items, setItems] = useState([])

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    const generated = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      symbol: SYMBOLS[i % SYMBOLS.length],
      left: Math.random() * 100,
      size: 14 + Math.random() * 12,
      duration: 18 + Math.random() * 14,
      delay: -Math.random() * 20,
    }))
    setItems(generated)
  }, [])

  if (items.length === 0) return null

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {items.map((it) => (
        <span
          key={it.id}
          className="floaty"
          style={{
            left: `${it.left}vw`,
            fontSize: `${it.size}px`,
            animationDuration: `${it.duration}s`,
            animationDelay: `${it.delay}s`,
          }}
        >
          {it.symbol}
        </span>
      ))}
    </div>
  )
}
