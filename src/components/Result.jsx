import { useEffect, useState } from 'react'
import CatImage from './CatImage.jsx'
import { RESULT_ORDER, results as allResults } from '../data/results.js'

export default function Result({
  result,
  percents,
  isTie,
  onRestart,
  onShare,
  onToIntro,
}) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="animate-screenIn text-center">
      <span className="inline-block bg-lavender dark:bg-lavender-dark/30 text-[#6d5bb5] dark:text-lavender font-extrabold text-xs tracking-wider uppercase px-4 py-2 rounded-full mb-3">
        {isTie ? 'Ничья! Твой котик-архетип' : 'Твой котик-архетип'}
      </span>

      <span
        className="block text-5xl mb-2 animate-gentleSway"
        aria-hidden="true"
      >
        {result.emoji}
      </span>

      <h2 className="text-3xl sm:text-4xl font-extrabold mb-1.5 text-ink dark:text-cream">
        {result.title}
      </h2>

      <p className="text-ink/80 dark:text-cream/75 max-w-xl mx-auto mb-4">
        {result.desc}
      </p>

      <div className="max-w-xl mx-auto rounded-2xl px-4 py-3 mb-5 bg-gradient-to-br from-peach/55 to-lavender/55 dark:from-peach-dark/20 dark:to-lavender-dark/25 font-bold text-ink dark:text-cream">
        <span className="block text-xs uppercase tracking-wider text-muted dark:text-cream/60 mb-1">
          Суперсила
        </span>
        {result.superpower}
      </div>

      <div className="max-w-xl mx-auto rounded-2xl px-4 py-3 mb-5 bg-cream/90 dark:bg-white/5 border border-dashed border-peach-dark/50 dark:border-white/15 text-ink/85 dark:text-cream/85 font-bold">
        {result.compliment}
      </div>

      <div className="max-w-xl mx-auto mb-5 text-left">
        <h3 className="text-xs uppercase tracking-wider text-muted dark:text-cream/60 mb-2 text-center font-bold">
          Твоя кошачья формула
        </h3>
        {RESULT_ORDER.map((key) => {
          const r = allResults[key]
          const pct = percents[key] || 0
          return (
            <div
              key={key}
              className="flex items-center gap-2 sm:gap-2.5 mb-2 text-sm font-bold"
            >
              <span className="w-5 sm:w-6 text-center shrink-0" aria-hidden="true">
                {r.emoji}
              </span>
              <span className="w-24 sm:w-36 shrink-0 text-ink/85 dark:text-cream/85 leading-tight break-words">
                {r.title}
              </span>
              <span className="flex-1 min-w-0 h-2.5 rounded-full bg-lavender/55 dark:bg-white/10 overflow-hidden">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-peach-dark to-lavender-dark transition-[width] duration-1000"
                  style={{
                    width: animated ? `${pct}%` : '0%',
                    transitionTimingFunction: 'cubic-bezier(0.33, 1, 0.68, 1)',
                  }}
                />
              </span>
              <span className="w-9 sm:w-11 text-right shrink-0 text-muted dark:text-cream/60">
                {pct}%
              </span>
            </div>
          )
        })}
      </div>

      <CatImage />

      <div className="flex flex-wrap gap-2.5 justify-center">
        <button
          type="button"
          onClick={onShare}
          className="rounded-full px-6 py-3.5 font-extrabold text-white bg-gradient-to-br from-peach-dark to-lavender-dark shadow-[0_12px_24px_rgba(167,139,250,0.26)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
        >
          Поделиться результатом
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="rounded-full px-6 py-3.5 font-extrabold text-ink dark:text-cream bg-white/90 dark:bg-white/10 border-2 border-peach-dark/35 dark:border-white/15 transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
        >
          Пройти ещё раз
        </button>
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={onToIntro}
          className="text-xs font-bold text-muted dark:text-cream/60 hover:text-ink dark:hover:text-cream underline-offset-4 hover:underline"
        >
          На стартовый экран
        </button>
      </div>
    </div>
  )
}
