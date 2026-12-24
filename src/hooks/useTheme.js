import { useCallback, useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

export function useTheme() {
  const [theme, setTheme] = useLocalStorage('cat-quiz:theme', 'light')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [setTheme])

  return { theme, toggle }
}
