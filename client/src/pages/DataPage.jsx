import { useState } from 'react'
import {
  Alert, Box, Button, Card, CardContent, CircularProgress, List, ListItem, ListItemText, Snackbar, Stack, Typography
} from '@mui/material'
import { Download } from '@mui/icons-material'
import { usePortfolio } from '../hooks/usePortfolio'
import { downloadExport } from '../api/portfolioApi'
import { readJsonFile } from '../utils/readJsonFile'
import { FileImportButton } from '../components/FileImportButton'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { LoadingState } from '../components/LoadingState'
import { ErrorState } from '../components/ErrorState'

export function DataPage() {
  const { portfolio, status, loadError, reload, importPortfolio, resetPortfolio } = usePortfolio()
  const [isExporting, setIsExporting] = useState(false)
  const [exportError, setExportError] = useState('')
  const [isImporting, setIsImporting] = useState(false)
  const [importError, setImportError] = useState('')
  const [importDetails, setImportDetails] = useState(null)
  const [pendingImport, setPendingImport] = useState(null)
  const [pendingReset, setPendingReset] = useState(null)
  const [isResetting, setIsResetting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  async function handleExport() {
    setIsExporting(true)
    setExportError('')

    try {
      const fileName = await downloadExport()
      setSuccessMessage(`Your portfolio was exported as ${fileName}.`)
    } catch (error) {
      setExportError(error.message)
    } finally {
      setIsExporting(false)
    }
  }

  async function applyImport(file) {
    setIsImporting(true)
    setImportError('')
    setImportDetails(null)

    try {
      await importPortfolio(file)
      setSuccessMessage('The portfolio was imported.')
    } catch (error) {
      setImportError(error.message)
      setImportDetails(error.details ?? null)
    } finally {
      setPendingImport(null)
      setIsImporting(false)
    }
  }

  async function handleFileSelected(selectedFile) {
    setImportError('')
    setImportDetails(null)

    try {
      const file = await readJsonFile(selectedFile)
      if (portfolio) {
        setPendingImport(file)
      } else {
        await applyImport(file)
      }
    } catch (error) {
      setImportError(error.message)
    }
  }

  async function applyReset(mode) {
    setIsResetting(true)

    try {
      await resetPortfolio(mode)
      setSuccessMessage('The portfolio was reset.')
    } catch (error) {
      setImportError(error.message)
    } finally {
      setPendingReset(null)
      setIsResetting(false)
    }
  }

  function handleReset(mode) {
    if (portfolio) {
      setPendingReset(mode)
    } else {
      applyReset(mode)
    }
  }

  return (
    <>
      <title>Import & Export | Student Portfolio Builder</title>
      <Typography variant="h4" component="h1" gutterBottom>
        Import & Export
      </Typography>

      {status === 'loading' && <LoadingState />}
      {status === 'error' && <ErrorState message={loadError} onRetry={reload} />}

      {(status === 'ready' || status === 'empty') && (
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
                disabled={!portfolio || isExporting}
              >
                {isExporting ? 'Preparing file…' : 'Download JSON'}
              </Button>
              {!portfolio && (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  There is no portfolio to export yet.
                </Typography>
              )}
              {exportError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {exportError}
                </Alert>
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
                      Importing the file…
                    </Typography>
                  </Box>
                )}
              </Stack>
              {importError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {importError} Your current portfolio was not changed.
                  {importDetails && (
                    <List dense disablePadding sx={{ mt: 1 }}>
                      {Object.entries(importDetails).map(([path, message]) => (
                        <ListItem key={path} disableGutters>
                          <ListItemText primary={message} secondary={path} />
                        </ListItem>
                      ))}
                    </List>
                  )}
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
                <Button variant="outlined" onClick={() => handleReset('sample')} disabled={isResetting}>
                  Reset to sample data
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => handleReset('empty')}
                  disabled={isResetting}
                >
                  Reset to an empty portfolio
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      )}

      <ConfirmDialog
        open={pendingImport !== null}
        title="Import this portfolio?"
        message="Your current portfolio will be replaced. Continue?"
        confirmLabel="Import"
        onConfirm={() => applyImport(pendingImport)}
        onCancel={() => setPendingImport(null)}
        busy={isImporting}
      />

      <ConfirmDialog
        open={pendingReset !== null}
        title="Reset your portfolio?"
        message="Your current portfolio will be replaced. Continue?"
        confirmLabel="Reset"
        onConfirm={() => applyReset(pendingReset)}
        onCancel={() => setPendingReset(null)}
        busy={isResetting}
      />

      <Snackbar open={successMessage !== ''} autoHideDuration={4000} onClose={() => setSuccessMessage('')}>
        <Alert severity="success" variant="filled" onClose={() => setSuccessMessage('')}>
          {successMessage}
        </Alert>
      </Snackbar>
    </>
  )
}