export function toFieldErrors(details) {
  const errors = {}

  for (const [path, message] of Object.entries(details ?? {})) {
    const field = path.split('.')[0]
    if (!errors[field]) {
      errors[field] = message
    }
  }

  return errors
}