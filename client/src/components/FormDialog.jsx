import { useId, useRef } from 'react'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material'

export function FormDialog({ open, title, onClose, onSubmit, isSaving = false, error = '', children }) {
  const formId = useId()
  const titleId = useId()
  const formRef = useRef(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const errors = await onSubmit()
    const firstInvalidField = Object.keys(errors ?? {})[0]

    if (firstInvalidField) {
      formRef.current?.elements.namedItem(firstInvalidField)?.focus()
    }
  }

  return (
    <Dialog
      open={open}
      onClose={isSaving ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby={titleId}
    >
      <DialogTitle id={titleId}>{title}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Box component="form" id={formId} ref={formRef} onSubmit={handleSubmit} noValidate sx={{ pt: 1 }}>
          {children}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isSaving}>
          Cancel
        </Button>
        <Button type="submit" form={formId} variant="contained" disabled={isSaving}>
          {isSaving ? 'Saving…' : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}