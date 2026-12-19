import express from 'express';
import { prisma } from './lib/prisma.js';
import { portfolioRouter } from './routes/portfolioRoutes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

export const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', async (req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ data: { status: 'ok' } });
});

app.use('/api/portfolio', portfolioRouter);

app.use(notFound);
app.use(errorHandler);