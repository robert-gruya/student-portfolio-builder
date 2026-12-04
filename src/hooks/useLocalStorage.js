import { useState } from 'react'

function readValue(key, initialValue) {
  try {
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item) : initialValue
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error)
    return initialValue
  }
}

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => readValue(key, initialValue))
  const [saveError, setSaveError] = useState(false)

  const setValue = (value) => {
    const nextValue = typeof value === 'function' ? value(storedValue) : value
    setStoredValue(nextValue)

    try {
      window.localStorage.setItem(key, JSON.stringify(nextValue))
      setSaveError(false)
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
      setSaveError(true)
    }
  }

  return [storedValue, setValue, saveError]
}