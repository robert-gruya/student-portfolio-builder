import { PortfolioContext } from './portfolioContext'
import { portfolioReducer } from './portfolioReducer'
import { useLocalStorage } from '../hooks/useLocalStorage'

const STORAGE_KEY = 'spb-portfolio-v1'

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio, saveError] = useLocalStorage(STORAGE_KEY, null)

  function dispatch(action) {
    setPortfolio(portfolioReducer(portfolio, action))
  }

  const value = { portfolio, dispatch, saveError }

  return (
    <PortfolioContext value={value}>
      {children}
    </PortfolioContext>
  )
}