export const MAX_FILE_SIZE = 1024 * 1024

export async function readJsonFile(file) {
  if (!file.name.toLowerCase().endsWith('.json')) {
    throw new Error('Choose a file with the .json extension.')
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('The file is larger than 1 MB. A portfolio file is usually only a few KB.')
  }

  const text = await file.text()

  try {
    return JSON.parse(text)
  } catch {
    throw new Error('The file is not valid JSON.')
  }
}