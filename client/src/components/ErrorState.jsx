import { Alert, Button } from '@mui/material'

export function ErrorState({ message, onRetry }) {
  return (
    <Alert
      severity="error"
      sx={{ my: 4 }}
      action={
        onRetry && (
          <Button color="inherit" size="small" onClick={onRetry}>
            Retry
          </Button>
        )
      }
    >
      {message}
    </Alert>
  )
}