import { HttpError } from '../errors.js';

export function parseWithSchema(schema, value, message = 'Validation failed') {
  const result = schema.safeParse(value);

  if (!result.success) {
    const details = {};
    for (const issue of result.error.issues) {
      const field = issue.path.join('.') || 'body';
      if (!details[field]) {
        details[field] = issue.message;
      }
    }
    throw new HttpError(400, message, details);
  }

  return result.data;
}

export function parseId(value) {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id < 1 || String(id) !== value) {
    throw new HttpError(400, 'Invalid id');
  }

  return id;
}