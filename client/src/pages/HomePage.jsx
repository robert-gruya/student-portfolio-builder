import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Alert, Box, Button, Stack, Typography } from '@mui/material'
import { usePortfolio } from '../hooks/usePortfolio'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { LoadingState } from '../components/LoadingState'
import { ErrorState } from '../components/ErrorState'

export function HomePage() {
  const { portfolio, status, loadError, reload, resetPortfolio } = usePortfolio()
  const navigate = useNavigate()
  const [pendingMode, setPendingMode] = useState(null)
  const [isStarting, setIsStarting] = useState(false)
  const [startError, setStartError] = useState('')

  async function startWith(mode) {
    setPendingMode(null)
    setIsStarting(true)
    setStartError('')

    try {
      await resetPortfolio(mode)
      navigate('/editor')
    } catch (error) {
      setStartError(error.message)
      setIsStarting(false)
    }
  }

  function handleStart(mode) {
    if (portfolio) {
      setPendingMode(mode)
    } else {
      startWith(mode)
    }
  }

  const canStart = status === 'ready' || status === 'empty'

  return (
    <Box sx={{ textAlign: 'center', py: { xs: 4, md: 8 } }}>
      <title>Student Portfolio Builder</title>

      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
        Build your student portfolio
      </Typography>
      <Typography variant="h6" component="p" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
        Fill in your details, see your portfolio live and save it as a JSON file.
      </Typography>

      {status === 'loading' && <LoadingState />}
      {status === 'error' && <ErrorState message={loadError} onRetry={reload} />}

      {canStart && (
        <Stack spacing={2} sx={{ alignItems: 'center' }}>
          {portfolio && (
            <Button variant="contained" size="large" onClick={() => navigate('/editor')} disabled={isStarting}>
              Continue editing
            </Button>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant={portfolio ? 'outlined' : 'contained'}
              size="large"
              onClick={() => handleStart('sample')}
              disabled={isStarting}
            >
              Start with sample data
            </Button>
            <Button variant="outlined" size="large" onClick={() => handleStart('empty')} disabled={isStarting}>
              Start blank
            </Button>
          </Stack>
          {isStarting && (
            <Typography role="status" color="text.secondary">
              Creating your portfolio…
            </Typography>
          )}
          {startError && <Alert severity="error">{startError}</Alert>}
        </Stack>
      )}

      <ConfirmDialog
        open={pendingMode !== null}
        title="Replace your portfolio?"
        message="Your current portfolio will be replaced. Continue?"
        confirmLabel="Replace"
        onConfirm={() => startWith(pendingMode)}
        onCancel={() => setPendingMode(null)}
      />
    </Box>
  )
}