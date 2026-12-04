import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Box, Button, Stack, Typography } from '@mui/material'
import { usePortfolio } from '../hooks/usePortfolio'
import { ConfirmDialog } from '../components/ConfirmDialog'
import samplePortfolio from '../data/samplePortfolio.json'
import emptyPortfolio from '../data/emptyPortfolio.json'

export function HomePage() {
  const { portfolio, dispatch } = usePortfolio()
  const navigate = useNavigate()
  const [pendingStart, setPendingStart] = useState(null)

  function startWith(startPortfolio) {
    dispatch({ type: 'RESET_PORTFOLIO', payload: startPortfolio })
    navigate('/editor')
  }

  function handleStart(startPortfolio) {
    if (portfolio) {
      setPendingStart(startPortfolio)
    } else {
      startWith(startPortfolio)
    }
  }

  return (
    <Box sx={{ textAlign: 'center', py: { xs: 4, md: 8 } }}>
      <title>Student Portfolio Builder</title>

      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
        Build your student portfolio
      </Typography>
      <Typography variant="h6" component="p" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
        Fill in your details, see your portfolio live and save it as a JSON file.
      </Typography>

    <Stack spacing={2} sx={{ alignItems: 'center' }}>
        {portfolio && (
          <Button variant="contained" size="large" onClick={() => navigate('/editor')}>
            Continue editing
          </Button>
        )}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            variant={portfolio ? 'outlined' : 'contained'}
            size="large"
            onClick={() => handleStart(samplePortfolio)}
          >
            Start with sample data
          </Button>
          <Button variant="outlined" size="large" onClick={() => handleStart(emptyPortfolio)}>
            Start blank
          </Button>
        </Stack>
      </Stack>

      <ConfirmDialog
        open={pendingStart !== null}
        title="Replace your portfolio?"
        message="Your current portfolio will be replaced. Continue?"
        confirmLabel="Replace"
        onConfirm={() => {
          startWith(pendingStart)
          setPendingStart(null)
        }}
        onCancel={() => setPendingStart(null)}
      />
    </Box>
  )
}