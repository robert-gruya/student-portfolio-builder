import { useState } from 'react'
import { Box, Button, Chip, MenuItem, Stack, TextField, Typography } from '@mui/material'
import { Add } from '@mui/icons-material'
import { SKILL_LEVELS, validateSkill } from '../utils/validation'

export function SkillsEditor({ skills, onAdd, onRemove }) {
  const [name, setName] = useState('')
  const [level, setLevel] = useState('Intermediate')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const errors = validateSkill({ name, level }, skills)

    if (errors.name) {
      setError(errors.name)
      return
    }

    onAdd({ id: crypto.randomUUID(), name: name.trim(), level })
    setName('')
    setError('')
  }

  return (
    <>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'flex-start' } }}>
          <TextField
            label="Skill"
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={Boolean(error)}
            helperText={error || 'For example: React'}
            required
            fullWidth
          />
          <TextField
            select
            label="Level"
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            sx={{ minWidth: 170 }}
          >
            {SKILL_LEVELS.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
          <Button type="submit" variant="contained" startIcon={<Add />} sx={{ height: 56, flexShrink: 0 }}>
            Add skill
          </Button>
        </Stack>
      </Box>

      {skills.length === 0 ? (
        <Typography color="text.secondary" sx={{ mt: 3 }}>
          No skills yet. Add your first skill above.
        </Typography>
      ) : (
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mt: 3 }}>
          {skills.map((skill) => (
            <Chip
              key={skill.id}
              label={`${skill.name} · ${skill.level}`}
              onDelete={() => onRemove(skill.id)}
              aria-label={`${skill.name}, ${skill.level}. Press Delete to remove`}
            />
          ))}
        </Stack>
      )}
    </>
  )
}