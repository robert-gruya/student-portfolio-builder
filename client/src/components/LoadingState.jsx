import { Box, CircularProgress, Typography } from '@mui/material'

export function LoadingState({ message = 'Loading portfolio…' }) {
  return (
    <Box
      role="status"
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, py: 8 }}
    >
      <CircularProgress size={28} aria-hidden="true" />
      <Typography color="text.secondary">{message}</Typography>
    </Box>
  )
}