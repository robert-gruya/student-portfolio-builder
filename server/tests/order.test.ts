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

async function skillIds() {
  const response = await request(app).get('/api/portfolio/skills');
  return response.body.data.map((skill) => skill.id);
}

describe('Reordering', () => {
  test('saves a complete new order', async () => {
    const reversed = (await skillIds()).reverse();

    const response = await request(app).put('/api/portfolio/skills/order').send({ ids: reversed });

    expect(response.status).toBe(200);
    expect(response.body.data.map((skill) => skill.id)).toEqual(reversed);
    expect(response.body.data.map((skill) => skill.position)).toEqual([0, 1, 2, 3, 4]);
  });

  test('rejects an incomplete order and keeps the old one', async () => {
    const before = await skillIds();

    const response = await request(app).put('/api/portfolio/skills/order').send({ ids: [before[0]] });

    expect(response.status).toBe(400);
    expect(await skillIds()).toEqual(before);
  });

  test('rejects an order with the same id twice', async () => {
    const ids = await skillIds();
    const withDuplicate = [ids[0], ids[0], ids[1], ids[2], ids[3]];

    const response = await request(app).put('/api/portfolio/skills/order').send({ ids: withDuplicate });

    expect(response.status).toBe(400);
  });
});