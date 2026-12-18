import { Stack, TextField } from '@mui/material'

export function LinkForm({ values, errors, onChange }) {
  return (
    <Stack spacing={2}>
      <TextField
        name="label"
        label="Label"
        value={values.label}
        onChange={onChange}
        error={Boolean(errors.label)}
        helperText={errors.label || 'For example: GitHub, LinkedIn, Blog'}
        required
        fullWidth
        autoFocus
      />
      <TextField
        name="url"
        label="URL"
        value={values.url}
        onChange={onChange}
        error={Boolean(errors.url)}
        helperText={errors.url || 'For example: https://github.com/your-name'}
        required
        fullWidth
      />
    </Stack>
  )
}