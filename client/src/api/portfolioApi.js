import { ApiError, apiRequest } from './apiClient'

export async function fetchPortfolio(signal) {
  const result = await apiRequest('/portfolio', { signal })
  return result.data
}

export async function saveProfile(profile) {
  const result = await apiRequest('/portfolio/profile', { method: 'PUT', body: profile })
  return result.data
}

export async function saveTheme(theme) {
  const result = await apiRequest('/portfolio/theme', { method: 'PUT', body: theme })
  return result.data
}

export async function resetPortfolio(mode) {
  const result = await apiRequest('/portfolio/reset', { method: 'POST', body: { mode } })
  return result.data
}

export async function importPortfolio(file) {
  const result = await apiRequest('/portfolio/import', { method: 'POST', body: file })
  return result.data
}

export async function createEntry(section, values) {
  const result = await apiRequest(`/portfolio/${section}`, { method: 'POST', body: values })
  return result.data
}

export async function updateEntry(section, id, values) {
  const result = await apiRequest(`/portfolio/${section}/${id}`, { method: 'PATCH', body: values })
  return result.data
}

export async function deleteEntry(section, id) {
  await apiRequest(`/portfolio/${section}/${id}`, { method: 'DELETE' })
}

export async function saveOrder(section, ids) {
  const result = await apiRequest(`/portfolio/${section}/order`, { method: 'PUT', body: { ids } })
  return result.data
}

export async function searchProjects(params, signal) {
  const query = new URLSearchParams(params).toString()
  return apiRequest(`/portfolio/projects?${query}`, { signal })
}

export async function downloadExport() {
  let response

  try {
    response = await fetch('/api/portfolio/export')
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Check that it is running.')
  }

  if (!response.ok) {
    const result = await response.json().catch(() => null)
    throw new ApiError(response.status, result?.message ?? 'The export failed. Please try again.')
  }

  const blob = await response.blob()
  const disposition = response.headers.get('Content-Disposition') ?? ''
  const fileName = /filename="?([^"]+)"?/.exec(disposition)?.[1] ?? 'portfolio.json'

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)

  return fileName
}