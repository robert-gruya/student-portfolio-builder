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