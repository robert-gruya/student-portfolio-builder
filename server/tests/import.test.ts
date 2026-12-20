import { readFile } from 'node:fs/promises';
import { afterAll, beforeEach, describe, expect, test } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';
import { prisma, useSamplePortfolio } from './helpers.js';

const sampleFile = JSON.parse(
  await readFile(new URL('../prisma/sample-portfolio.json', import.meta.url), 'utf8')
);

beforeEach(async () => {
  await useSamplePortfolio();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('Import', () => {
  test('rejects an invalid file and keeps the current portfolio', async () => {
    await request(app).put('/api/portfolio/profile').send({ fullName: 'Before Import' });

    const response = await request(app)
      .post('/api/portfolio/import')
      .send({ ...sampleFile, version: 2 });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('The file is not a valid portfolio');
    expect(response.body.details.version).toBeDefined();

    const current = await request(app).get('/api/portfolio');
    expect(current.body.data.profile.fullName).toBe('Before Import');
  });

  test('imports a valid file and replaces the portfolio', async () => {
    const file = {
      ...sampleFile,
      profile: { ...sampleFile.profile, fullName: 'Imported Student' },
      skills: [{ name: 'Rust', level: 'Beginner' }]
    };

    const response = await request(app).post('/api/portfolio/import').send(file);

    expect(response.status).toBe(200);
    expect(response.body.data.profile.fullName).toBe('Imported Student');
    expect(response.body.data.skills).toHaveLength(1);
  });
});

describe('Export', () => {
  test('returns the file format without database ids', async () => {
    const response = await request(app).get('/api/portfolio/export');

    expect(response.status).toBe(200);
    expect(response.headers['content-disposition']).toContain('portfolio-ana-popescu.json');

    const file = JSON.parse(response.text);
    expect(file.version).toBe(1);
    expect(file.skills).toHaveLength(5);
    expect(file.skills[0].id).toBeUndefined();
  });
});