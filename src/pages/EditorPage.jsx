import { useNavigate } from 'react-router'
import { Grid, Paper, Typography } from '@mui/material'
import { usePortfolio } from '../hooks/usePortfolio'
import { EmptyState } from '../components/EmptyState'
import { PortfolioPreview } from '../components/PortfolioPreview'

export function EditorPage() {
  const { portfolio } = usePortfolio()
  const navigate = useNavigate()

  return (
    <>
      <title>Editor | Student Portfolio Builder</title>
      <Typography variant="h4" component="h1" gutterBottom>
        Editor
      </Typography>

      {!portfolio ? (
        <EmptyState
          message="There is no portfolio yet. Start with sample data or with an empty portfolio."
          actionLabel="Go to the home page"
          onAction={() => navigate('/')}
        />
      ) : (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper variant="outlined" sx={{ p: 3 }}>
              <Typography color="text.secondary">The editor forms will be added here.</Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper variant="outlined" sx={{ p: 3 }} aria-label="Live preview">
              <PortfolioPreview portfolio={portfolio} embedded />
            </Paper>
          </Grid>
        </Grid>
      )}
    </>
  )
}