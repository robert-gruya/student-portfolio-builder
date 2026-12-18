import { SKILL_LEVELS } from '../utils/validation'
import { FONTS, PALETTES } from '../theme/themeOptions'

export const MAX_FILE_SIZE = 1024 * 1024

const PROFILE_FIELDS = ['fullName', 'headline', 'bio', 'email', 'location', 'photoUrl']

function isObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isString(value) {
  return typeof value === 'string'
}

function isYear(value) {
  return Number.isInteger(value)
}

function hasStrings(object, fields) {
  return isObject(object) && fields.every((field) => isString(object[field]))
}

export function validatePortfolioData(data) {
  if (!isObject(data)) {
    return 'The file does not contain a portfolio.'
  }

  if (data.version !== 1) {
    return 'This file was made with an unsupported version of the app.'
  }

  const { profile, skills, education, projects, links, theme } = data

  if (!hasStrings(profile, PROFILE_FIELDS)) {
    return 'The profile section is missing or has the wrong format.'
  }

  const skillsAreValid = Array.isArray(skills) && skills.every((skill) =>
    hasStrings(skill, ['id', 'name']) && SKILL_LEVELS.includes(skill.level)
  )
  if (!skillsAreValid) {
    return 'The skills section has the wrong format.'
  }

  const educationIsValid = Array.isArray(education) && education.every((entry) =>
    hasStrings(entry, ['id', 'institution', 'field', 'description']) &&
    isYear(entry.startYear) &&
    (entry.endYear === null || isYear(entry.endYear))
  )
  if (!educationIsValid) {
    return 'The education section has the wrong format.'
  }

  const projectsAreValid = Array.isArray(projects) && projects.every((project) =>
    hasStrings(project, ['id', 'title', 'description', 'liveUrl', 'repoUrl']) &&
    Array.isArray(project.technologies) &&
    project.technologies.every(isString)
  )
  if (!projectsAreValid) {
    return 'The projects section has the wrong format.'
  }

  const linksAreValid = Array.isArray(links) && links.every((link) =>
    hasStrings(link, ['id', 'label', 'url'])
  )
  if (!linksAreValid) {
    return 'The links section has the wrong format.'
  }

  if (!isObject(theme) || !(theme.palette in PALETTES) || !(theme.font in FONTS)) {
    return 'The theme section has the wrong format.'
  }

  return ''
}

export async function readPortfolioFile(file) {
  if (!file.name.toLowerCase().endsWith('.json')) {
    throw new Error('Choose a file with the .json extension.')
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('The file is larger than 1 MB. A portfolio file is usually only a few KB.')
  }

  const text = await file.text()

  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('The file is not valid JSON.')
  }

  const error = validatePortfolioData(data)
  if (error) {
    throw new Error(error)
  }

  return data
}

function createFileName(fullName) {
  const slug = fullName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  return `portfolio-${slug || 'student'}.json`
}

export function exportPortfolio(portfolio) {
  const json = JSON.stringify(portfolio, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = createFileName(portfolio.profile.fullName)
  link.click()

  URL.revokeObjectURL(url)
}