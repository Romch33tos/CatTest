import { useCallback, useEffect, useRef, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) return initialValue
      return JSON.parse(raw)
    } catch {
      return initialValue
    }
  })

  const keyRef = useRef(key)
  keyRef.current = key

  useEffect(() => {
    try {
      window.localStorage.setItem(keyRef.current, JSON.stringify(value))
    } catch {
      // ignore quota / privacy errors
    }
  }, [value])

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(keyRef.current)
    } catch {
      // ignore
    }
    setValue(initialValue)
  }, [initialValue])

  return [value, setValue, remove]
}
