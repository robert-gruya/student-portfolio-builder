import { Box, Button, Typography } from '@mui/material'

export function EmptyState({ message, actionLabel, onAction }) {
  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 4,
        px: 2,
        border: '1px dashed',
        borderColor: 'divider',
        borderRadius: 2
      }}
    >
      <Typography color="text.secondary" sx={{ mb: actionLabel ? 2 : 0 }}>
        {message}
      </Typography>
      {actionLabel && (
        <Button variant="outlined" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Box>
  )
}