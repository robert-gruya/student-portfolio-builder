import { Router } from 'express';
import { parseWithSchema } from '../validation/validate.js';
import { profileSchema, resetSchema, themeSchema } from '../validation/schemas.js';
import * as portfolioService from '../services/portfolioService.js';

export const portfolioRouter = Router();

portfolioRouter.get('/', async (req, res) => {
  const portfolio = await portfolioService.getPortfolio();
  res.json({ data: portfolio });
});

portfolioRouter.put('/profile', async (req, res) => {
  const data = parseWithSchema(profileSchema, req.body);
  const profile = await portfolioService.updateProfile(data);
  res.json({ data: profile });
});

portfolioRouter.put('/theme', async (req, res) => {
  const data = parseWithSchema(themeSchema, req.body);
  const theme = await portfolioService.updateTheme(data);
  res.json({ data: theme });
});

portfolioRouter.post('/reset', async (req, res) => {
  const { mode } = parseWithSchema(resetSchema, req.body);
  const portfolio = await portfolioService.resetPortfolio(mode);
  res.status(201).json({ data: portfolio });
});
portfolioRouter.get('/export', async (req, res) => {
  const data = await portfolioService.exportPortfolio();
  res.attachment(portfolioService.exportFileName(data.profile.fullName));
  res.type('application/json').send(JSON.stringify(data, null, 2));
});

portfolioRouter.post('/import', async (req, res) => {
  const portfolio = await portfolioService.importPortfolio(req.body);
  res.json({ data: portfolio });
});