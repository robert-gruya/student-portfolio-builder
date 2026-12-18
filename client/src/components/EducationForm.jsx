import { Stack, TextField } from '@mui/material'

export function EducationForm({ values, errors, onChange }) {
  return (
    <Stack spacing={2}>
      <TextField
        name="institution"
        label="Institution"
        value={values.institution}
        onChange={onChange}
        error={Boolean(errors.institution)}
        helperText={errors.institution}
        required
        fullWidth
        autoFocus
      />
      <TextField
        name="field"
        label="Field of study"
        value={values.field}
        onChange={onChange}
        error={Boolean(errors.field)}
        helperText={errors.field}
        required
        fullWidth
      />
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField
          name="startYear"
          label="Start year"
          type="number"
          value={values.startYear}
          onChange={onChange}
          error={Boolean(errors.startYear)}
          helperText={errors.startYear}
          required
          fullWidth
        />
        <TextField
          name="endYear"
          label="End year"
          type="number"
          value={values.endYear}
          onChange={onChange}
          error={Boolean(errors.endYear)}
          helperText={errors.endYear || 'Leave empty if you are still studying'}
          fullWidth
        />
      </Stack>
      <TextField
        name="description"
        label="Description"
        value={values.description}
        onChange={onChange}
        error={Boolean(errors.description)}
        helperText={errors.description || 'Optional'}
        multiline
        minRows={2}
        fullWidth
      />
    </Stack>
  )
}