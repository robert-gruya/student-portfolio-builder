import { afterAll, beforeEach, describe, expect, test } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';
import { emptyDatabase, prisma } from './helpers.js';

beforeEach(async () => {
  await emptyDatabase();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('Whole portfolio', () => {
  test('returns 404 when there is no portfolio yet', async () => {
    const response = await request(app).get('/api/portfolio');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: 'No portfolio yet' });
  });

  test('reset creates the sample portfolio', async () => {
    const response = await request(app).post('/api/portfolio/reset').send({ mode: 'sample' });

    expect(response.status).toBe(201);
    expect(response.body.data.profile.fullName).toBe('Ana Popescu');
    expect(response.body.data.skills).toHaveLength(5);
  });

  test('returns 404 for an unknown API route', async () => {
    const response = await request(app).get('/api/does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body.message).toBe('Route not found');
  });
});