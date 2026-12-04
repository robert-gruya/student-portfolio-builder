import { useId, useRef } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material'

export function FormDialog({ open, title, onClose, onSubmit, children }) {
  const formId = useId()
  const titleId = useId()
  const formRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()
    const errors = onSubmit()
    const firstInvalidField = Object.keys(errors)[0]

    if (firstInvalidField) {
      formRef.current.elements.namedItem(firstInvalidField)?.focus()
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby={titleId}>
      <DialogTitle id={titleId}>{title}</DialogTitle>
      <DialogContent>
        <Box component="form" id={formId} ref={formRef} onSubmit={handleSubmit} noValidate sx={{ pt: 1 }}>
          {children}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button type="submit" form={formId} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  )
}