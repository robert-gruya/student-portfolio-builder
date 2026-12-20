const SERVER_UNREACHABLE = 'Cannot reach the server. Check that it is running.'

export class ApiError extends Error {
  constructor(status, message, details = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

export async function apiRequest(path, { method = 'GET', body, signal } = {}) {
  let response

  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiError(0, SERVER_UNREACHABLE)
  }

  if (response.status === 204) return null

  const result = await response.json().catch(() => null)

  if (!response.ok) {
    if (!result && response.status >= 500) {
      throw new ApiError(response.status, SERVER_UNREACHABLE)
    }
    throw new ApiError(
      response.status,
      result?.message ?? `Request failed (${response.status})`,
      result?.details ?? null
    )
  }

  return result
}