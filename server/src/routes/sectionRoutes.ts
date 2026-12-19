import { Router } from 'express';
import { parseId } from '../validation/validate.js';
import * as sectionService from '../services/sectionService.js';
import { searchProjects } from '../services/projectSearch.js';

export const sectionRouter = Router();

sectionRouter.get('/:section', async (req, res) => {
  const section = sectionService.getSection(req.params.section);

  if (req.params.section === 'projects') {
    return res.json(await searchProjects(req.query));
  }

  const entries = await sectionService.listEntries(section);
  res.json({ data: entries });
});

sectionRouter.get('/:section/:id', async (req, res) => {
  const section = sectionService.getSection(req.params.section);
  const entry = await sectionService.getEntry(section, parseId(req.params.id));
  res.json({ data: entry });
});

sectionRouter.post('/:section', async (req, res) => {
  const section = sectionService.getSection(req.params.section);
  const entry = await sectionService.createEntry(section, req.body);
  res
    .status(201)
    .location(`/api/portfolio/${req.params.section}/${entry.id}`)
    .json({ data: entry });
});

sectionRouter.put('/:section/order', async (req, res) => {
  const section = sectionService.getSection(req.params.section);
  const entries = await sectionService.reorderEntries(section, req.body);
  res.json({ data: entries });
});

sectionRouter.patch('/:section/:id', async (req, res) => {
  const section = sectionService.getSection(req.params.section);
  const entry = await sectionService.updateEntry(section, parseId(req.params.id), req.body);
  res.json({ data: entry });
});

sectionRouter.delete('/:section/:id', async (req, res) => {
  const section = sectionService.getSection(req.params.section);
  await sectionService.deleteEntry(section, parseId(req.params.id));
  res.status(204).end();
});