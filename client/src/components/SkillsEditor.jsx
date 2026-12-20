import { useState } from 'react'
import {
  Alert, Box, Button, IconButton, List, ListItem, ListItemText, MenuItem, Stack, TextField, Typography
} from '@mui/material'
import { Add, Delete } from '@mui/icons-material'
import { usePortfolio } from '../hooks/usePortfolio'
import { useReorder } from '../hooks/useReorder'
import { SKILL_LEVELS, validateSkill } from '../utils/validation'
import { toFieldErrors } from '../utils/serverErrors'
import { MoveButtons } from './MoveButtons'

export function SkillsEditor({ skills }) {
  const { createEntry, deleteEntry, refresh } = usePortfolio()
  const { moveEntry, isMoving, moveError, clearMoveError } = useReorder('skills', skills)
  const [name, setName] = useState('')
  const [level, setLevel] = useState('Intermediate')
  const [error, setError] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [notice, setNotice] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const errors = validateSkill({ name, level }, skills)

    if (errors.name) {
      setError(errors.name)
      return
    }

    setIsAdding(true)
    setError('')

    try {
      await createEntry('skills', { name: name.trim(), level })
      setName('')
    } catch (requestError) {
      const fieldErrors = toFieldErrors(requestError.details)
      setError(fieldErrors.name ?? requestError.message)
    } finally {
      setIsAdding(false)
    }
  }

  async function handleDelete(skill) {
    setDeletingId(skill.id)
    setNotice('')

    try {
      await deleteEntry('skills', skill.id)
    } catch (requestError) {
      if (requestError.status === 404) {
        setNotice('This skill no longer exists. The list was reloaded.')
        refresh()
      } else {
        setNotice(requestError.message)
      }
    } finally {
      setDeletingId(null)
    }
  }

  const errorMessage = notice || moveError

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
          <Button
            type="submit"
            variant="contained"
            startIcon={<Add />}
            disabled={isAdding}
            sx={{ height: 56, flexShrink: 0 }}
          >
            {isAdding ? 'Adding…' : 'Add skill'}
          </Button>
        </Stack>
      </Box>

      {errorMessage && (
        <Alert
          severity="error"
          sx={{ mt: 2 }}
          onClose={() => {
            setNotice('')
            clearMoveError()
          }}
        >
          {errorMessage}
        </Alert>
      )}

      {skills.length === 0 ? (
        <Typography color="text.secondary" sx={{ mt: 3 }}>
          No skills yet. Add your first skill above.
        </Typography>
      ) : (
        <List disablePadding sx={{ mt: 2 }}>
          {skills.map((skill, index) => (
            <ListItem
              key={skill.id}
              divider
              sx={{ pr: 17 }}
              secondaryAction={
                <Stack direction="row">
                  <MoveButtons
                    section="skills"
                    id={skill.id}
                    name={skill.name}
                    index={index}
                    count={skills.length}
                    disabled={isMoving}
                    onMove={moveEntry}
                  />
                  <IconButton
                    aria-label={`Delete ${skill.name}`}
                    onClick={() => handleDelete(skill)}
                    disabled={deletingId === skill.id}
                  >
                    <Delete />
                  </IconButton>
                </Stack>
              }
            >
              <ListItemText primary={skill.name} secondary={skill.level} />
            </ListItem>
          ))}
        </List>
      )}
    </>
  )
}