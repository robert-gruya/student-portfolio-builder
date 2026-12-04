import { useState } from 'react'
import {
  Alert, Box, Button, Card, CardContent, CircularProgress, Snackbar, Stack, Typography
} from '@mui/material'
import { Download } from '@mui/icons-material'
import { usePortfolio } from '../hooks/usePortfolio'
import { exportPortfolio, readPortfolioFile } from '../services/portfolioStorage'
import { FileImportButton } from '../components/FileImportButton'
import { ConfirmDialog } from '../components/ConfirmDialog'
import samplePortfolio from '../data/samplePortfolio.json'
import emptyPortfolio from '../data/emptyPortfolio.json'

export function DataPage() {
  const { portfolio, dispatch } = usePortfolio()
  const [isImporting, setIsImporting] = useState(false)
  const [importError, setImportError] = useState('')
  const [pendingImport, setPendingImport] = useState(null)
  const [pendingReset, setPendingReset] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')

  function handleExport() {
    exportPortfolio(portfolio)
    setSuccessMessage('Your portfolio was exported as a JSON file.')
  }

  function applyImport(importedPortfolio) {
    dispatch({ type: 'IMPORT_PORTFOLIO', payload: importedPortfolio })
    setPendingImport(null)
    setSuccessMessage('The portfolio was imported.')
  }

  async function handleFileSelected(file) {
    setIsImporting(true)
    setImportError('')

    try {
      const importedPortfolio = await readPortfolioFile(file)
      if (portfolio) {
        setPendingImport(importedPortfolio)
      } else {
        applyImport(importedPortfolio)
      }
    } catch (error) {
      setImportError(error.message)
    } finally {
      setIsImporting(false)
    }
  }

  function applyReset(startPortfolio) {
    dispatch({ type: 'RESET_PORTFOLIO', payload: startPortfolio })
    setPendingReset(null)
    setSuccessMessage('The portfolio was reset.')
  }

  function handleReset(startPortfolio) {
    if (portfolio) {
      setPendingReset(startPortfolio)
    } else {
      applyReset(startPortfolio)
    }
  }

  return (
    <>
      <title>Import & Export | Student Portfolio Builder</title>
      <Typography variant="h4" component="h1" gutterBottom>
        Import & Export
      </Typography>

      <Stack spacing={3}>
        <Card variant="outlined" component="section">
          <CardContent>
            <Typography variant="h6" component="h2" gutterBottom>
              Export
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Download your portfolio as a JSON file. Keep it as a backup or use it on another computer.
            </Typography>
            <Button
              variant="contained"
              startIcon={<Download />}
              onClick={handleExport}
              disabled={!portfolio}
            >
              Download JSON
            </Button>
            {!portfolio && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                There is no portfolio to export yet.
              </Typography>
            )}
          </CardContent>
        </Card>

        <Card variant="outlined" component="section">
          <CardContent>
            <Typography variant="h6" component="h2" gutterBottom>
              Import
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Choose a .json file exported from this app. It will replace your current portfolio.
            </Typography>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <FileImportButton onFileSelected={handleFileSelected} disabled={isImporting} />
              {isImporting && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={20} aria-hidden="true" />
                  <Typography variant="body2" role="status">
                    Checking the file…
                  </Typography>
                </Box>
              )}
            </Stack>
            {importError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {importError} Your current portfolio was not changed.
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card variant="outlined" component="section">
          <CardContent>
            <Typography variant="h6" component="h2" gutterBottom>
              Reset
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Start again with the sample data or with an empty portfolio.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button variant="outlined" onClick={() => handleReset(samplePortfolio)}>
                Reset to sample data
              </Button>
              <Button variant="outlined" color="error" onClick={() => handleReset(emptyPortfolio)}>
                Reset to an empty portfolio
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      <ConfirmDialog
        open={pendingImport !== null}
        title="Import this portfolio?"
        message="Your current portfolio will be replaced. Continue?"
        confirmLabel="Import"
        onConfirm={() => applyImport(pendingImport)}
        onCancel={() => setPendingImport(null)}
      />

      <ConfirmDialog
        open={pendingReset !== null}
        title="Reset your portfolio?"
        message="Your current portfolio will be replaced. Continue?"
        confirmLabel="Reset"
        onConfirm={() => applyReset(pendingReset)}
        onCancel={() => setPendingReset(null)}
      />

      <Snackbar
        open={successMessage !== ''}
        autoHideDuration={4000}
        onClose={() => setSuccessMessage('')}
      >
        <Alert severity="success" variant="filled" onClose={() => setSuccessMessage('')}>
          {successMessage}
        </Alert>
      </Snackbar>
    </>
  )
}