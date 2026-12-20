import { afterAll, beforeEach, describe, expect, test } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';
import { prisma, useSamplePortfolio } from './helpers.js';

beforeEach(async () => {
  await useSamplePortfolio();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('Skills validation', () => {
  test('returns 400 with details when the name is missing', async () => {
    const response = await request(app).post('/api/portfolio/skills').send({ level: 'Beginner' });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Validation failed');
    expect(response.body.details.name).toBe('Skill name is required');
  });

  test('returns 400 for an id that is not a number', async () => {
    const response = await request(app).get('/api/portfolio/skills/abc');

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Invalid id');
  });
});

describe('Skills conflicts', () => {
  test('returns 409 for a duplicate name, also with different letter case', async () => {
    const exact = await request(app)
      .post('/api/portfolio/skills')
      .send({ name: 'React', level: 'Advanced' });
    const differentCase = await request(app)
      .post('/api/portfolio/skills')
      .send({ name: 'react', level: 'Advanced' });

    expect(exact.status).toBe(409);
    expect(differentCase.status).toBe(409);
    expect(differentCase.body.message).toBe('A skill with this name already exists');
  });
});