export default function Intro({ onStart }) {
  return (
    <div className="animate-screenIn text-center pt-3 pb-1">
      <span
        className="inline-block text-5xl mb-2 animate-gentleSway"
        aria-hidden="true"
      >
        🐈
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 text-ink dark:text-cream">
        Какой ты котик?
      </h1>
      <p className="text-ink/80 dark:text-cream/75 max-w-lg mx-auto mb-6">
        12 коротких вопросов — и мы расскажем, какой у тебя кошачий архетип,
        какая у тебя суперсила и насколько ты совместим с другими котиками.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="rounded-full px-7 py-4 font-extrabold text-white bg-gradient-to-br from-peach-dark to-lavender-dark shadow-[0_12px_24px_rgba(167,139,250,0.26)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
      >
        Узнать, какой я котик
      </button>
    </div>
  )
}
