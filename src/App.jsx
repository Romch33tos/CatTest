import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Intro from './components/Intro.jsx'
import Question from './components/Question.jsx'
import Result from './components/Result.jsx'
import ProgressBar from './components/ProgressBar.jsx'
import Floaties from './components/Floaties.jsx'
import Confetti from './components/Confetti.jsx'
import { useQuiz } from './hooks/useQuiz.js'
import { useSound } from './hooks/useSound.js'
import { useTheme } from './hooks/useTheme.js'
import { shareResult } from './utils/share.js'

function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1900)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 bottom-6 -translate-x-1/2 z-[200] bg-ink/90 text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-lg animate-screenIn"
    >
      {message}
    </div>
  )
}

export default function App() {
  const quiz = useQuiz()
  const sound = useSound()
  const theme = useTheme()
  const [toast, setToast] = useState(null)
  const [confettiTrigger, setConfettiTrigger] = useState(0)

  useEffect(() => {
    if (quiz.screen === 'result' && !quiz.allSkipped) {
      setConfettiTrigger((n) => n + 1)
      sound.playPurr()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz.screen, quiz.allSkipped])

  const handleStart = () => {
    sound.playMeow()
    quiz.start()
  }

  const handleAnswer = (index) => {
    sound.playMeow()
    quiz.answer(index)
  }

  const handleSkip = () => {
    quiz.skip()
  }

  const handleBack = () => {
    quiz.goBack()
  }

  const handleRestart = () => {
    sound.playMeow()
    quiz.restart()
  }

  const handleToIntro = () => {
    quiz.toIntro()
  }

  const handleShare = async () => {
    const res = await shareResult(quiz.result)
    if (res.ok) {
      setToast(
        res.method === 'native'
          ? 'Спасибо, что делишься 🐾'
          : 'Результат скопирован 🐾'
      )
    } else if (!res.aborted) {
      setToast('Не получилось скопировать :(')
    }
  }

  const footerText =
    quiz.screen === 'intro'
      ? 'Сделано с любовью к котикам 🧡 и к тебе 🐾'
      : quiz.screen === 'result'
      ? quiz.allSkipped
        ? 'Ничего страшного — попробуй ещё раз 🐾'
        : 'Спасибо, что прошёл тест 🧡 Ты — классный, в любом котике это видно 🐾'
      : 'Отвечай спокойно и в своё удовольствие 🐾'

  return (
    <div className="min-h-screen flex items-start justify-center p-4 sm:p-6 relative">
      <div className="paw-bg" aria-hidden="true" />
      <Floaties />
      <Confetti trigger={confettiTrigger} />

      <main className="w-full max-w-[680px] relative z-10 my-auto">
        <section className="relative bg-white/85 dark:bg-white/5 backdrop-blur-md border border-white/90 dark:border-white/10 rounded-card shadow-card px-5 py-6 sm:px-6 sm:py-7">
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-1.5 rounded-t-card bg-gradient-to-r from-peach-dark to-lavender-dark opacity-70"
          />

          <Header
            showBack={
              quiz.screen === 'question' && quiz.currentQuestion > 0
            }
            onBack={handleBack}
            theme={theme.theme}
            onToggleTheme={theme.toggle}
            soundOn={sound.soundOn}
            onToggleSound={sound.toggle}
          />

          {quiz.screen === 'question' && (
            <ProgressBar
              current={quiz.currentQuestion}
              total={quiz.totalQuestions}
            />
          )}

          {quiz.screen === 'intro' && <Intro onStart={handleStart} />}

          {quiz.screen === 'question' && quiz.currentQuestionData && (
            <Question
              key={quiz.currentQuestionData.id}
              question={quiz.currentQuestionData}
              selectedIndex={quiz.history[quiz.currentQuestion]}
              onAnswer={handleAnswer}
              onSkip={handleSkip}
            />
          )}

          {quiz.screen === 'result' &&
            (quiz.allSkipped ? (
              <div className="animate-screenIn text-center py-4">
                <span className="block text-5xl mb-3" aria-hidden="true">
                  🙈
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-ink dark:text-cream">
                  Ты пропустил все вопросы
                </h2>
                <p className="text-ink/75 dark:text-cream/70 max-w-md mx-auto mb-6">
                  Так мы не узнаем, какой ты котик. Ответь хотя бы на один
                  вопрос — и всё получится!
                </p>
                <div className="flex flex-wrap gap-2.5 justify-center">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="rounded-full px-6 py-3.5 font-extrabold text-white bg-gradient-to-br from-peach-dark to-lavender-dark shadow-[0_12px_24px_rgba(167,139,250,0.26)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
                  >
                    Пройти заново
                  </button>
                  <button
                    type="button"
                    onClick={handleToIntro}
                    className="rounded-full px-6 py-3.5 font-extrabold text-ink dark:text-cream bg-white/90 dark:bg-white/10 border-2 border-peach-dark/35 dark:border-white/15 transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
                  >
                    На стартовый экран
                  </button>
                </div>
              </div>
            ) : (
              <Result
                result={quiz.result}
                percents={quiz.percents}
                isTie={quiz.winner.tie}
                onRestart={handleRestart}
                onShare={handleShare}
                onToIntro={handleToIntro}
              />
            ))}

          <p className="text-center text-muted dark:text-cream/60 text-sm mt-4 leading-relaxed">
            {footerText}
          </p>
        </section>
      </main>

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  )
}
