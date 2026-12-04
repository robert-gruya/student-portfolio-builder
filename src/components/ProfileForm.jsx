import { Stack, TextField } from '@mui/material'
import { validateProfile } from '../utils/validation'

export function ProfileForm({ profile, onChange }) {
  const errors = validateProfile(profile)

  function handleChange(event) {
    onChange({ [event.target.name]: event.target.value })
  }

  return (
    <Stack spacing={2}>
      <TextField
        name="fullName"
        label="Full name"
        value={profile.fullName}
        onChange={handleChange}
        error={Boolean(errors.fullName)}
        helperText={errors.fullName}
        required
        fullWidth
      />
      <TextField
        name="headline"
        label="Headline"
        value={profile.headline}
        onChange={handleChange}
        error={Boolean(errors.headline)}
        helperText={errors.headline || 'For example: Computer Science student'}
        fullWidth
      />
      <TextField
        name="email"
        label="Email"
        type="email"
        value={profile.email}
        onChange={handleChange}
        error={Boolean(errors.email)}
        helperText={errors.email}
        fullWidth
      />
      <TextField
        name="location"
        label="Location"
        value={profile.location}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        name="photoUrl"
        label="Photo URL"
        value={profile.photoUrl}
        onChange={handleChange}
        error={Boolean(errors.photoUrl)}
        helperText={errors.photoUrl || 'Optional. A link to an image, for example your GitHub avatar'}
        fullWidth
      />
      <TextField
        name="bio"
        label="Bio"
        value={profile.bio}
        onChange={handleChange}
        error={Boolean(errors.bio)}
        helperText={errors.bio || `${profile.bio.length}/500 characters`}
        multiline
        minRows={4}
        fullWidth
      />
    </Stack>
  )
}