export default function ProgressBar({ current, total }) {
  const percent = Math.round((current / total) * 100)
  return (
    <div className="mb-6">
      <div className="flex justify-between text-sm font-bold text-muted dark:text-cream/60 mb-2">
        <span>
          Вопрос {current + 1} из {total}
        </span>
        <span>{percent}%</span>
      </div>
      <div
        className="h-3 rounded-full overflow-hidden bg-lavender/65 dark:bg-white/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-peach-dark to-lavender-dark transition-[width] duration-700"
          style={{
            width: `${percent}%`,
            transitionTimingFunction: 'cubic-bezier(0.33, 1, 0.68, 1)',
          }}
        />
      </div>
    </div>
  )
}
