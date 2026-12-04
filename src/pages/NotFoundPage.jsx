import { Link as RouterLink } from 'react-router'
import { Box, Button, Stack, Typography } from '@mui/material'

export function NotFoundPage() {
  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <title>Page not found | Student Portfolio Builder</title>
      <Typography variant="h3" component="h1" gutterBottom>
        Page not found
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        The page you are looking for does not exist. Check the address or go back to the app.
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
        <Button component={RouterLink} to="/" variant="contained">
          Go to the home page
        </Button>
        <Button component={RouterLink} to="/editor" variant="outlined">
          Open the editor
        </Button>
      </Stack>
    </Box>
  )
}