import { useNavigate } from 'react-router'
import { Paper, Typography } from '@mui/material'
import { usePortfolio } from '../hooks/usePortfolio'
import { EmptyState } from '../components/EmptyState'
import { PortfolioPreview } from '../components/PortfolioPreview'

export function PreviewPage() {
  const { portfolio } = usePortfolio()
  const navigate = useNavigate()

  if (!portfolio) {
    return (
      <>
        <title>Preview | Student Portfolio Builder</title>
        <Typography variant="h4" component="h1" gutterBottom>
          Preview
        </Typography>
        <EmptyState
          message="There is no portfolio to preview yet."
          actionLabel="Go to the home page"
          onAction={() => navigate('/')}
        />
      </>
    )
  }

  return (
    <>
      <title>Preview | Student Portfolio Builder</title>
      <Paper variant="outlined" sx={{ p: { xs: 2, md: 5 } }}>
        <PortfolioPreview portfolio={portfolio} />
      </Paper>
    </>
  )
}