import { useEffect, useState } from 'react'
import { searchProjects } from '../api/portfolioApi'

export const PROJECTS_PAGE_SIZE = 5

export function useProjectSearch({ search, technology, sort, page }, enabled) {
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()

    const timeoutId = setTimeout(() => {
      setIsLoading(true)

      searchProjects({ search, technology, sort, page, pageSize: PROJECTS_PAGE_SIZE }, controller.signal)
        .then((response) => {
          setResult(response)
          setError('')
          setIsLoading(false)
        })
        .catch((requestError) => {
          if (requestError.name === 'AbortError') return
          setError(requestError.message)
          setIsLoading(false)
        })
    }, 300)

    return () => {
      clearTimeout(timeoutId)
      controller.abort()
    }
  }, [search, technology, sort, page, enabled, refreshCount])

  return {
    result,
    isLoading,
    error,
    refresh: () => setRefreshCount((count) => count + 1)
  }
}