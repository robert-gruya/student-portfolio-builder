import { Button, Container, Stack, Typography } from '@mui/material'
import { PortfolioProvider } from './context/PortfolioProvider'
import { usePortfolio } from './hooks/usePortfolio'
import samplePortfolio from './data/samplePortfolio.json'
import emptyPortfolio from './data/emptyPortfolio.json'

function DataTest() {
  const { portfolio, dispatch, saveError } = usePortfolio()

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Data layer test
      </Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button
          variant="contained"
          onClick={() => dispatch({ type: 'RESET_PORTFOLIO', payload: samplePortfolio })}
        >
          Start with sample
        </Button>
        <Button
          variant="outlined"
          onClick={() => dispatch({ type: 'RESET_PORTFOLIO', payload: emptyPortfolio })}
        >
          Start blank
        </Button>
        <Button
          disabled={!portfolio}
          onClick={() => dispatch({ type: 'UPDATE_PROFILE', payload: { fullName: 'Test Name' } })}
        >
          Change name
        </Button>
      </Stack>

      <Typography>Save error: {saveError ? 'yes' : 'no'}</Typography>
      <pre>{JSON.stringify(portfolio, null, 2)}</pre>
    </Container>
  )
}

function App() {
  return (
    <PortfolioProvider>
      <DataTest />
    </PortfolioProvider>
  )
}

export default App