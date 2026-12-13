import { useEffect, useState } from 'react'

function readValue(key, initialValue) {
  try {
    const stored = localStorage.getItem(key)
    return stored === null ? initialValue : JSON.parse(stored)
  } catch {
    // missing storage or corrupted JSON
    return initialValue
  }
}

// Same call shape as useState: const [value, setValue] = useLocalStorage('key', default)
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readValue(key, initialValue))

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage can be full or disabled; the app keeps working without saving
    }
  }, [key, value])

  return [value, setValue]
}
