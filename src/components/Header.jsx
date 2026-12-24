import BackButton from './BackButton.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import SoundToggle from './SoundToggle.jsx'

export default function Header({
  showBack,
  onBack,
  theme,
  onToggleTheme,
  soundOn,
  onToggleSound,
}) {
  return (
    <div className="flex justify-between items-center gap-3 mb-4 min-h-[40px]">
      <BackButton onClick={onBack} hidden={!showBack} />
      <div className="flex gap-2 ml-auto">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <SoundToggle soundOn={soundOn} onToggle={onToggleSound} />
      </div>
    </div>
  )
}
