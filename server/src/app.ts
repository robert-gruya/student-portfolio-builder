import express from 'express';
import { prisma } from './lib/prisma.js';

export const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', async (req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ data: { status: 'ok' } });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});