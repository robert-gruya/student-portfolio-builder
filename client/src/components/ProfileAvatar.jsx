import { Avatar } from '@mui/material'

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'

  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

export function ProfileAvatar({ fullName, photoUrl, size = 96 }) {
  const name = fullName.trim() || 'Student'

  return (
    <Avatar
      src={photoUrl || undefined}
      alt={`Photo of ${name}`}
      role={photoUrl ? undefined : 'img'}
      aria-label={photoUrl ? undefined : name}
      sx={{ width: size, height: size, bgcolor: 'primary.main', fontSize: size / 2.5 }}
    >
      {getInitials(fullName)}
    </Avatar>
  )
}