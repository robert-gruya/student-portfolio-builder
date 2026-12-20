import { useState } from 'react'
import { Alert, Button, Stack, Typography } from '@mui/material'
import { usePortfolio } from '../hooks/usePortfolio'
import { validateProfile } from '../utils/validation'
import { toFieldErrors } from '../utils/serverErrors'
import { ProfileForm } from './ProfileForm'

export function ProfileEditor({ savedProfile, draft, onDraftChange }) {
  const { saveProfile } = usePortfolio()
  const [serverErrors, setServerErrors] = useState({})
  const [saveError, setSaveError] = useState('')
  const [savedMessage, setSavedMessage] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const values = draft ?? savedProfile
  const clientErrors = validateProfile(values)
  const errors = { ...serverErrors, ...clientErrors }
  const hasUnsavedChanges = draft !== null
  const hasClientErrors = Object.keys(clientErrors).length > 0

  function handleChange(changes) {
    setServerErrors({})
    setSaveError('')
    setSavedMessage('')
    onDraftChange({ ...values, ...changes })
  }

  async function handleSave() {
    if (hasClientErrors) return

    setIsSaving(true)
    setSaveError('')

    try {
      await saveProfile(values)
      onDraftChange(null)
      setSavedMessage('Profile saved')
    } catch (error) {
      setServerErrors(toFieldErrors(error.details))
      setSaveError(error.message)
    } finally {
      setIsSaving(false)
    }
  }

  function handleDiscard() {
    onDraftChange(null)
    setServerErrors({})
    setSaveError('')
  }

  return (
    <>
      <ProfileForm profile={values} errors={errors} onChange={handleChange} />

      <Stack direction="row" spacing={2} useFlexGap sx={{ mt: 3, alignItems: 'center', flexWrap: 'wrap' }}>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!hasUnsavedChanges || isSaving || hasClientErrors}
        >
          {isSaving ? 'Saving…' : 'Save profile'}
        </Button>
        <Button onClick={handleDiscard} disabled={!hasUnsavedChanges || isSaving}>
          Discard
        </Button>
        <Typography role="status" variant="body2" color="text.secondary">
          {hasUnsavedChanges ? 'You have unsaved changes' : savedMessage}
        </Typography>
      </Stack>

      {saveError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {saveError}
        </Alert>
      )}
    </>
  )
}