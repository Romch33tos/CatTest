import { useEffect, useState } from 'react'

export default function Question({
  question,
  selectedIndex,
  onAnswer,
  onSkip,
}) {
  const [picked, setPicked] = useState(selectedIndex ?? null)

  useEffect(() => {
    setPicked(selectedIndex ?? null)
  }, [question.id, selectedIndex])

  const handleClick = (index) => {
    if (picked !== null) return
    setPicked(index)
    setTimeout(() => onAnswer(index), 320)
  }

  return (
    <div className="animate-screenIn">
      <h2 className="text-xl sm:text-2xl font-extrabold mb-5 text-ink dark:text-cream">
        {question.text}
      </h2>

      <div className="grid gap-3">
        {question.options.map((opt, index) => {
          const isSelected = picked === index
          return (
            <button
              key={index}
              type="button"
              onClick={() => handleClick(index)}
              disabled={picked !== null && !isSelected}
              className={
                'w-full flex items-center gap-3 text-left font-bold rounded-2xl px-4 py-4 border-2 transition-all duration-300 ' +
                (isSelected
                  ? 'border-lavender-dark bg-lavender/40 dark:bg-lavender-dark/20 shadow-[0_10px_22px_rgba(167,139,250,0.22)] -translate-y-0.5'
                  : 'border-peach-dark/25 bg-white/90 dark:bg-white/5 dark:border-white/10 hover:-translate-y-0.5 hover:border-peach-dark hover:bg-[#fffaf6] dark:hover:bg-white/10 hover:shadow-[0_10px_22px_rgba(245,169,127,0.16)]') +
                (picked !== null && !isSelected ? ' opacity-60' : '')
              }
            >
              <span className="text-2xl shrink-0" aria-hidden="true">
                {opt.emoji}
              </span>
              <span className="text-ink dark:text-cream">{opt.text}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-5 text-center">
        <button
          type="button"
          onClick={onSkip}
          disabled={picked !== null}
          className="text-sm font-bold text-muted dark:text-cream/60 hover:text-ink dark:hover:text-cream underline-offset-4 hover:underline disabled:opacity-40"
        >
          Пропустить вопрос
        </button>
      </div>
    </div>
  )
}
