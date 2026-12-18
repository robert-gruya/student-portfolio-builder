export const EMPTY_EDUCATION_VALUES = {
  institution: '',
  field: '',
  startYear: '',
  endYear: '',
  description: ''
}

export function toEducationValues(entry) {
  return {
    ...entry,
    startYear: String(entry.startYear),
    endYear: entry.endYear === null ? '' : String(entry.endYear)
  }
}

export function toEducationItem(values) {
  return {
    institution: values.institution.trim(),
    field: values.field.trim(),
    startYear: Number(values.startYear),
    endYear: values.endYear ? Number(values.endYear) : null,
    description: values.description.trim()
  }
}

export const EMPTY_PROJECT_VALUES = {
  title: '',
  description: '',
  technologies: '',
  liveUrl: '',
  repoUrl: ''
}

export function parseTechnologies(text) {
  return text
    .split(',')
    .map((technology) => technology.trim())
    .filter(Boolean)
}

export function toProjectValues(project) {
  return { ...project, technologies: project.technologies.join(', ') }
}

export function toProjectItem(values) {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    technologies: parseTechnologies(values.technologies),
    liveUrl: values.liveUrl.trim(),
    repoUrl: values.repoUrl.trim()
  }
}

export const EMPTY_LINK_VALUES = { label: '', url: '' }

export function toLinkValues(link) {
  return { ...link }
}

export function toLinkItem(values) {
  return {
    label: values.label.trim(),
    url: values.url.trim()
  }
}