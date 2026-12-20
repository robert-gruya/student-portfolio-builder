import * as z from 'zod';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^https?:\/\/\S+$/i;
const URL_MESSAGE = 'The URL must start with http:// or https://';

function text(label, max) {
  return z
    .string({
      error: (issue) => (issue.input === undefined ? `${label} is required` : `${label} must be text`)
    })
    .trim()
    .max(max, `${label} must have at most ${max} characters`);
}

function requiredText(label, max) {
  return text(label, max).min(1, `${label} is required`);
}

function optionalUrl(label) {
  return text(label, 500)
    .refine((value) => value === '' || URL_PATTERN.test(value), URL_MESSAGE)
    .default('');
}

export const profileSchema = z.object({
  fullName: requiredText('Full name', 60).min(2, 'Full name must have at least 2 characters'),
  headline: text('Headline', 80).default(''),
  bio: text('Bio', 500).default(''),
  email: text('Email', 255)
    .refine(
      (value) => value === '' || EMAIL_PATTERN.test(value),
      'Enter a valid email address, for example name@example.com'
    )
    .default(''),
  location: text('Location', 100).default(''),
  photoUrl: optionalUrl('Photo URL')
});

export const themeSchema = z.object({
  palette: z.enum(['indigo', 'teal', 'crimson', 'purple'], 'Choose a valid colour palette'),
  font: z.enum(['sans', 'serif', 'rounded'], 'Choose a valid font')
});

export const resetSchema = z.object({
  mode: z.enum(['sample', 'empty'], 'Mode must be "sample" or "empty"')
});

function year(label) {
  return z
    .number({
      error: (issue) => (issue.input === undefined ? `${label} is required` : `${label} must be a number`)
    })
    .int(`${label} must be a whole number`);
}

export const skillSchema = z.object({
  name: requiredText('Skill name', 30),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced'], 'Choose a level')
});

export const educationSchema = z
  .object({
    institution: requiredText('Institution', 100),
    field: requiredText('Field of study', 100),
    startYear: year('Start year')
      .min(1990, 'Start year must be 1990 or later')
      .refine((value) => value <= new Date().getFullYear() + 1, 'Start year cannot be later than next year'),
    endYear: year('End year').min(1990, 'Enter a valid year').nullable().default(null),
    description: text('Description', 300).default('')
  })
  .refine((entry) => entry.endYear === null || entry.endYear >= entry.startYear, {
    message: 'End year must be the same as or after the start year',
    path: ['endYear']
  });

export const projectSchema = z.object({
  title: requiredText('Title', 60),
  description: requiredText('Description', 300),
  technologies: z
    .array(requiredText('Technology', 30), 'Technologies must be a list')
    .max(10, 'Use at most 10 technologies')
    .default([]),
  liveUrl: optionalUrl('Live link'),
  repoUrl: optionalUrl('Code link')
});

export const linkSchema = z.object({
  label: requiredText('Label', 30),
  url: requiredText('URL', 500).refine((value) => URL_PATTERN.test(value), URL_MESSAGE)
});

export const orderSchema = z.object({
  ids: z.array(z.number().int().positive(), 'ids must be a list of entry ids')
});

export const projectQuerySchema = z.object({
  search: text('Search', 100).default(''),
  technology: text('Technology', 30).default(''),
  sort: z.enum(['position', 'title', 'newest'], 'Sort must be position, title or newest').default('position'),
  page: z.coerce.number('Page must be a number').int('Page must be a whole number').min(1, 'Page must be at least 1').default(1),
  pageSize: z.coerce
    .number('Page size must be a number')
    .int('Page size must be a whole number')
    .min(1, 'Page size must be at least 1')
    .max(50, 'Page size must be at most 50')
    .default(10)
});

const importProfileSchema = profileSchema.extend({
  fullName: text('Full name', 60)
    .refine((value) => value === '' || value.length >= 2, 'Full name must have at least 2 characters')
    .default('')
});

export const importSchema = z
  .object({
    version: z.literal(1, 'Only version 1 portfolio files can be imported'),
    profile: importProfileSchema,
    skills: z.array(skillSchema, 'Skills must be a list').max(100, 'Use at most 100 skills'),
    education: z.array(educationSchema, 'Education must be a list').max(100, 'Use at most 100 education entries'),
    projects: z.array(projectSchema, 'Projects must be a list').max(100, 'Use at most 100 projects'),
    links: z.array(linkSchema, 'Links must be a list').max(100, 'Use at most 100 links'),
    theme: themeSchema
  })
  .superRefine((data, context) => {
    const seen = new Set();
    data.skills.forEach((skill, index) => {
      const key = skill.name.toLowerCase();
      if (seen.has(key)) {
        context.addIssue({
          code: 'custom',
          message: 'This skill appears more than once in the file',
          path: ['skills', index, 'name']
        });
      }
      seen.add(key);
    });
  });