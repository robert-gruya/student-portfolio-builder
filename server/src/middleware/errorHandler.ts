import { Prisma } from '../../generated/prisma/client.js';
import { HttpError } from '../errors.js';

export function errorHandler(error, req, res, next) {
  if (error instanceof HttpError) {
    const body = error.details
      ? { message: error.message, details: error.details }
      : { message: error.message };
    return res.status(error.status).json(body);
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'The request body is not valid JSON' });
  }

  if (error.type === 'entity.too.large') {
    return res.status(413).json({ message: 'The request body is larger than 1 MB' });
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      return res.status(409).json({ message: 'A unique value already exists' });
    }
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Row not found' });
    }
    if (error.code === 'P2004') {
      return res.status(400).json({ message: 'The data breaks a database rule' });
    }
  }

  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
}