import express from 'express';

export const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.json({ data: { status: 'ok' } });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});