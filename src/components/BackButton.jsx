export default function BackButton({ onClick, hidden }) {
  if (hidden) return null
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Назад"
      className="w-10 h-10 rounded-full border border-peach-dark/35 bg-white/90 dark:bg-white/10 dark:border-white/15 text-ink dark:text-cream inline-flex items-center justify-center text-lg transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
    >
      ←
    </button>
  )
}
