import { useMemo } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import { CssBaseline } from '@mui/material'
import { ThemeProvider } from '@mui/material/styles'
import { PortfolioProvider } from './context/PortfolioProvider'
import { usePortfolio } from './hooks/usePortfolio'
import { createAppTheme } from './theme/createAppTheme'
import { AppLayout } from './components/AppLayout'
import { HomePage } from './pages/HomePage'
import { EditorPage } from './pages/EditorPage'
import { PreviewPage } from './pages/PreviewPage'
import { DataPage } from './pages/DataPage'
import { NotFoundPage } from './pages/NotFoundPage'

function ThemedApp() {
  const { portfolio } = usePortfolio()
  const themeChoice = portfolio?.theme
  const theme = useMemo(() => createAppTheme(themeChoice), [themeChoice])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="editor" element={<EditorPage />} />
            <Route path="preview" element={<PreviewPage />} />
            <Route path="data" element={<DataPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

function App() {
  return (
    <PortfolioProvider>
      <ThemedApp />
    </PortfolioProvider>
  )
}

export default App