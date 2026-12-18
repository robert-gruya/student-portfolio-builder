import { Stack, TextField } from '@mui/material'

export function ProjectForm({ values, errors, onChange }) {
  return (
    <Stack spacing={2}>
      <TextField
        name="title"
        label="Title"
        value={values.title}
        onChange={onChange}
        error={Boolean(errors.title)}
        helperText={errors.title}
        required
        fullWidth
        autoFocus
      />
      <TextField
        name="description"
        label="Description"
        value={values.description}
        onChange={onChange}
        error={Boolean(errors.description)}
        helperText={errors.description || `${values.description.length}/300 characters`}
        required
        multiline
        minRows={3}
        fullWidth
      />
      <TextField
        name="technologies"
        label="Technologies"
        value={values.technologies}
        onChange={onChange}
        error={Boolean(errors.technologies)}
        helperText={errors.technologies || 'Separate them with commas, for example: React, CSS'}
        fullWidth
      />
      <TextField
        name="liveUrl"
        label="Live link"
        value={values.liveUrl}
        onChange={onChange}
        error={Boolean(errors.liveUrl)}
        helperText={errors.liveUrl || 'Optional'}
        fullWidth
      />
      <TextField
        name="repoUrl"
        label="Code link (for example GitHub)"
        value={values.repoUrl}
        onChange={onChange}
        error={Boolean(errors.repoUrl)}
        helperText={errors.repoUrl || 'Optional'}
        fullWidth
      />
    </Stack>
  )
}