import { useNavigate } from 'react-router'
import { Paper, Typography } from '@mui/material'
import { usePortfolio } from '../hooks/usePortfolio'
import { EmptyState } from '../components/EmptyState'
import { ErrorState } from '../components/ErrorState'
import { LoadingState } from '../components/LoadingState'
import { PortfolioPreview } from '../components/PortfolioPreview'

export function PreviewPage() {
  const { portfolio, status, loadError, reload } = usePortfolio()
  const navigate = useNavigate()

  return (
    <>
      <title>Preview | Student Portfolio Builder</title>

      {status === 'loading' && <LoadingState />}
      {status === 'error' && <ErrorState message={loadError} onRetry={reload} />}

      {status === 'empty' && (
        <>
          <Typography variant="h4" component="h1" gutterBottom>
            Preview
          </Typography>
          <EmptyState
            message="There is no portfolio to preview yet."
            actionLabel="Go to the home page"
            onAction={() => navigate('/')}
          />
        </>
      )}

      {status === 'ready' && portfolio && (
        <Paper variant="outlined" sx={{ p: { xs: 2, md: 5 } }}>
          <PortfolioPreview portfolio={portfolio} />
        </Paper>
      )}
    </>
  )
}