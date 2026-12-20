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

describe('Projects CRUD', () => {
  test('creates, reads, updates and deletes a project', async () => {
    const created = await request(app)
      .post('/api/portfolio/projects')
      .send({ title: 'Test Project', description: 'Created by a test.', technologies: ['Node.js'] });

    expect(created.status).toBe(201);
    const id = created.body.data.id;
    expect(created.headers.location).toBe(`/api/portfolio/projects/${id}`);
    expect(created.body.data.position).toBe(3);

    const read = await request(app).get(`/api/portfolio/projects/${id}`);
    expect(read.status).toBe(200);
    expect(read.body.data.title).toBe('Test Project');

    const updated = await request(app)
      .patch(`/api/portfolio/projects/${id}`)
      .send({ title: 'Updated Project' });
    expect(updated.status).toBe(200);
    expect(updated.body.data.title).toBe('Updated Project');
    expect(updated.body.data.description).toBe('Created by a test.');

    const deleted = await request(app).delete(`/api/portfolio/projects/${id}`);
    expect(deleted.status).toBe(204);

    const readAgain = await request(app).get(`/api/portfolio/projects/${id}`);
    expect(readAgain.status).toBe(404);
  });

  test('returns 404 for a project that does not exist', async () => {
    const read = await request(app).get('/api/portfolio/projects/999999');
    const updated = await request(app).patch('/api/portfolio/projects/999999').send({ title: 'X' });
    const deleted = await request(app).delete('/api/portfolio/projects/999999');

    expect(read.status).toBe(404);
    expect(updated.status).toBe(404);
    expect(deleted.status).toBe(404);
    expect(read.body.message).toBe('Project not found');
  });
});

describe('Projects search and pagination', () => {
  test('returns the requested page and the total', async () => {
    for (let number = 1; number <= 9; number += 1) {
      await request(app)
        .post('/api/portfolio/projects')
        .send({ title: `Extra Project ${number}`, description: 'Extra project for paging.' });
    }

    const response = await request(app).get('/api/portfolio/projects?page=2&pageSize=5');

    expect(response.status).toBe(200);
    expect(response.body.total).toBe(12);
    expect(response.body.page).toBe(2);
    expect(response.body.pageSize).toBe(5);
    expect(response.body.data).toHaveLength(5);
  });

  test('filters by search text and by technology', async () => {
    const bySearch = await request(app).get('/api/portfolio/projects?search=WEATHER');
    expect(bySearch.body.total).toBe(1);
    expect(bySearch.body.data[0].title).toBe('Weather Dashboard');

    const byTechnology = await request(app).get('/api/portfolio/projects?technology=Java');
    expect(byTechnology.body.total).toBe(1);
    expect(byTechnology.body.data[0].title).toBe('Parking Lot Manager');
  });

  test('rejects query values that are not allowed', async () => {
    const response = await request(app).get('/api/portfolio/projects?sort=random&page=0');

    expect(response.status).toBe(400);
    expect(response.body.details.sort).toBeDefined();
    expect(response.body.details.page).toBeDefined();
  });
});