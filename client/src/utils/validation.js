import { parseTechnologies } from './formValues'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_PATTERN = /^https?:\/\/\S+$/i

export const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced']

function tooLong(value, max) {
  return value.trim().length > max
}

function checkUrl(value, label, required = false) {
  const url = value.trim()
  if (!url) return required ? `${label} is required` : ''
  return URL_PATTERN.test(url) ? '' : 'The URL must start with http:// or https://'
}

export function validateProfile(profile) {
  const errors = {}
  const fullName = profile.fullName.trim()

  if (!fullName) errors.fullName = 'Full name is required'
  else if (fullName.length < 2) errors.fullName = 'Full name must have at least 2 characters'
  else if (fullName.length > 60) errors.fullName = 'Full name must have at most 60 characters'

  if (tooLong(profile.headline, 80)) errors.headline = 'Headline must have at most 80 characters'

  const email = profile.email.trim()
  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address, for example name@example.com'
  }

  const photoError = checkUrl(profile.photoUrl, 'Photo URL')
  if (photoError) errors.photoUrl = photoError

  if (tooLong(profile.bio, 500)) errors.bio = 'Bio must have at most 500 characters'

  return errors
}

export function validateSkill(skill, existingSkills) {
  const errors = {}
  const name = skill.name.trim()

  if (!name) errors.name = 'Skill name is required'
  else if (name.length > 30) errors.name = 'Skill name must have at most 30 characters'
  else if (existingSkills.some((existing) => existing.name.toLowerCase() === name.toLowerCase())) {
    errors.name = 'This skill already exists'
  }

  if (!SKILL_LEVELS.includes(skill.level)) errors.level = 'Choose a level'

  return errors
}

export function validateEducation(values) {
  const errors = {}
  const maxYear = new Date().getFullYear() + 1

  if (!values.institution.trim()) errors.institution = 'Institution is required'
  else if (tooLong(values.institution, 100)) errors.institution = 'Institution must have at most 100 characters'

  if (!values.field.trim()) errors.field = 'Field of study is required'
  else if (tooLong(values.field, 100)) errors.field = 'Field of study must have at most 100 characters'

  const startYear = Number(values.startYear)
  if (!values.startYear) errors.startYear = 'Start year is required'
  else if (!Number.isInteger(startYear) || startYear < 1990 || startYear > maxYear) {
    errors.startYear = `Start year must be between 1990 and ${maxYear}`
  }

  if (values.endYear) {
    const endYear = Number(values.endYear)
    if (!Number.isInteger(endYear) || endYear < 1990) errors.endYear = 'Enter a valid year'
    else if (!errors.startYear && endYear < startYear) {
      errors.endYear = 'End year must be the same as or after the start year'
    }
  }

  if (tooLong(values.description, 300)) errors.description = 'Description must have at most 300 characters'

  return errors
}

export function validateProject(values) {
  const errors = {}

  if (!values.title.trim()) errors.title = 'Title is required'
  else if (tooLong(values.title, 60)) errors.title = 'Title must have at most 60 characters'

  if (!values.description.trim()) errors.description = 'Description is required'
  else if (tooLong(values.description, 300)) errors.description = 'Description must have at most 300 characters'

  if (parseTechnologies(values.technologies).length > 10) {
    errors.technologies = 'Use at most 10 technologies'
  }

  const liveError = checkUrl(values.liveUrl, 'Live link')
  if (liveError) errors.liveUrl = liveError

  const repoError = checkUrl(values.repoUrl, 'Code link')
  if (repoError) errors.repoUrl = repoError

  return errors
}

export function validateLink(values) {
  const errors = {}

  if (!values.label.trim()) errors.label = 'Label is required'
  else if (tooLong(values.label, 30)) errors.label = 'Label must have at most 30 characters'

  const urlError = checkUrl(values.url, 'URL', true)
  if (urlError) errors.url = urlError

  return errors
}