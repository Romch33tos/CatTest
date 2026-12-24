import { useCallback, useEffect, useMemo, useState } from 'react'
import { questions } from '../data/questions.js'
import {
  EMPTY_SCORES,
  applyPoints,
  calcPercents,
  getResultByKey,
  getWinner,
} from '../utils/scoring.js'
import { useLocalStorage } from './useLocalStorage.js'

const STORAGE_KEY = 'cat-quiz:progress'

const INITIAL_STATE = {
  screen: 'intro', // 'intro' | 'question' | 'result'
  currentQuestion: 0,
  history: [], // index выбранного варианта на каждый вопрос
  scores: EMPTY_SCORES,
}

export function useQuiz() {
  const [persisted, setPersisted, clearPersisted] = useLocalStorage(
    STORAGE_KEY,
    INITIAL_STATE
  )

  const [state, setState] = useState(() => {
    // Восстанавливаемся только если сохранение валидно
    if (
      persisted &&
      typeof persisted === 'object' &&
      (persisted.screen === 'intro' ||
        persisted.screen === 'question' ||
        persisted.screen === 'result') &&
      typeof persisted.currentQuestion === 'number' &&
      Array.isArray(persisted.history) &&
      persisted.scores &&
      typeof persisted.scores === 'object'
    ) {
      return persisted
    }
    return INITIAL_STATE
  })

  useEffect(() => {
    setPersisted(state)
  }, [state, setPersisted])

  const start = useCallback(() => {
    setState({
      screen: 'question',
      currentQuestion: 0,
      history: [],
      scores: EMPTY_SCORES,
    })
  }, [])

  const answer = useCallback((optionIndex) => {
    setState((prev) => {
      if (prev.screen !== 'question') return prev
      const q = questions[prev.currentQuestion]
      const opt = q.options[optionIndex]
      if (!opt) return prev

      const nextScores = applyPoints(prev.scores, opt.points, 1)
      const nextHistory = [...prev.history]
      nextHistory[prev.currentQuestion] = optionIndex

      const isLast = prev.currentQuestion === questions.length - 1
      return {
        screen: isLast ? 'result' : 'question',
        currentQuestion: isLast
          ? prev.currentQuestion
          : prev.currentQuestion + 1,
        history: nextHistory,
        scores: nextScores,
      }
    })
  }, [])

  const goBack = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'question' || prev.currentQuestion === 0) return prev
      const prevIdx = prev.currentQuestion - 1
      const prevOptionIndex = prev.history[prevIdx]
      const prevQ = questions[prevIdx]

      let nextScores = prev.scores
      if (
        typeof prevOptionIndex === 'number' &&
        prevQ.options[prevOptionIndex]
      ) {
        nextScores = applyPoints(
          prev.scores,
          prevQ.options[prevOptionIndex].points,
          -1
        )
      }

      const nextHistory = [...prev.history]
      delete nextHistory[prevIdx]

      return {
        screen: 'question',
        currentQuestion: prevIdx,
        history: nextHistory,
        scores: nextScores,
      }
    })
  }, [])

  const skip = useCallback(() => {
    setState((prev) => {
      if (prev.screen !== 'question') return prev
      const isLast = prev.currentQuestion === questions.length - 1
      return {
        screen: isLast ? 'result' : 'question',
        currentQuestion: isLast
          ? prev.currentQuestion
          : prev.currentQuestion + 1,
        history: prev.history,
        scores: prev.scores,
      }
    })
  }, [])

  const restart = useCallback(() => {
    setState({
      screen: 'question',
      currentQuestion: 0,
      history: [],
      scores: EMPTY_SCORES,
    })
  }, [])

  const toIntro = useCallback(() => {
    clearPersisted()
    setState(INITIAL_STATE)
  }, [clearPersisted])

  const winner = useMemo(() => getWinner(state.scores), [state.scores])
  const percents = useMemo(() => calcPercents(state.scores), [state.scores])
  const result = useMemo(() => getResultByKey(winner.key), [winner.key])

  return {
    screen: state.screen,
    currentQuestion: state.currentQuestion,
    history: state.history,
    scores: state.scores,
    winner,
    percents,
    result,
    totalQuestions: questions.length,
    currentQuestionData: questions[state.currentQuestion],
    start,
    answer,
    goBack,
    skip,
    restart,
    toIntro,
  }
}
