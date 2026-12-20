import { useEffect, useReducer, useState } from 'react'
import { PortfolioContext } from './portfolioContext'
import { portfolioReducer } from './portfolioReducer'
import * as portfolioApi from '../api/portfolioApi'

export function PortfolioProvider({ children }) {
  const [portfolio, dispatch] = useReducer(portfolioReducer, null)
  const [status, setStatus] = useState('loading')
  const [loadError, setLoadError] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    portfolioApi
      .fetchPortfolio(controller.signal)
      .then((data) => {
        dispatch({ type: 'LOAD_PORTFOLIO', payload: data })
        setStatus('ready')
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        if (error.status === 404) {
          dispatch({ type: 'LOAD_PORTFOLIO', payload: null })
          setStatus('empty')
          return
        }
        setLoadError(error.message)
        setStatus('error')
      })

    return () => controller.abort()
  }, [reloadCount])

  function reload() {
    setStatus('loading')
    setReloadCount((count) => count + 1)
  }

  async function refresh() {
    try {
      const data = await portfolioApi.fetchPortfolio()
      dispatch({ type: 'LOAD_PORTFOLIO', payload: data })
    } catch {
      reload()
    }
  }

  async function saveProfile(values) {
    const profile = await portfolioApi.saveProfile(values)
    dispatch({ type: 'UPDATE_PROFILE', payload: profile })
    return profile
  }

  async function saveTheme(theme) {
    const savedTheme = await portfolioApi.saveTheme(theme)
    dispatch({ type: 'SET_THEME', payload: savedTheme })
    return savedTheme
  }

  async function resetPortfolio(mode) {
    const data = await portfolioApi.resetPortfolio(mode)
    dispatch({ type: 'RESET_PORTFOLIO', payload: data })
    setStatus('ready')
    return data
  }

  async function importPortfolio(file) {
    const data = await portfolioApi.importPortfolio(file)
    dispatch({ type: 'IMPORT_PORTFOLIO', payload: data })
    setStatus('ready')
    return data
  }

  async function createEntry(section, values) {
    const item = await portfolioApi.createEntry(section, values)
    dispatch({ type: 'ADD_ITEM', payload: { section, item } })
    return item
  }

  async function updateEntry(section, id, values) {
    const item = await portfolioApi.updateEntry(section, id, values)
    dispatch({ type: 'UPDATE_ITEM', payload: { section, item } })
    return item
  }

  async function deleteEntry(section, id) {
    await portfolioApi.deleteEntry(section, id)
    dispatch({ type: 'REMOVE_ITEM', payload: { section, id } })
  }

  async function saveOrder(section, ids) {
    const items = await portfolioApi.saveOrder(section, ids)
    dispatch({ type: 'SET_SECTION', payload: { section, items } })
    return items
  }

  const value = {
    portfolio,
    status,
    loadError,
    reload,
    refresh,
    saveProfile,
    saveTheme,
    resetPortfolio,
    importPortfolio,
    createEntry,
    updateEntry,
    deleteEntry,
    saveOrder
  }

  return <PortfolioContext value={value}>{children}</PortfolioContext>
}