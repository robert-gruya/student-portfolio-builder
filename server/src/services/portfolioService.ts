import { readFile } from 'node:fs/promises';
import { prisma } from '../lib/prisma.js';
import { HttpError } from '../errors.js';
import { replacePortfolio } from './portfolioWriter.js';
import {
  educationSelect,
  linkSelect,
  profileSelect,
  projectSelect,
  skillSelect,
  themeSelect
} from './selects.js';
import { parseWithSchema } from '../validation/validate.js';
import { importSchema } from '../validation/schemas.js';

const DEFAULT_THEME = { palette: 'indigo', font: 'sans' };

const EMPTY_PORTFOLIO = {
  version: 1,
  profile: { fullName: '', headline: '', bio: '', email: '', location: '', photoUrl: '' },
  skills: [],
  education: [],
  projects: [],
  links: [],
  theme: DEFAULT_THEME
};

const byPosition = [{ position: 'asc' as const }, { id: 'asc' as const }];

export async function findProfileId() {
  const profile = await prisma.profile.findFirst({
    select: { id: true },
    orderBy: { id: 'asc' }
  });

  if (!profile) {
    throw new HttpError(404, 'No portfolio yet');
  }

  return profile.id;
}

export async function getPortfolio() {
  const profile = await prisma.profile.findFirst({
    orderBy: { id: 'asc' },
    select: {
      ...profileSelect,
      theme: { select: themeSelect },
      skills: { select: skillSelect, orderBy: byPosition },
      education: { select: educationSelect, orderBy: byPosition },
      projects: { select: projectSelect, orderBy: byPosition },
      links: { select: linkSelect, orderBy: byPosition }
    }
  });

  if (!profile) {
    throw new HttpError(404, 'No portfolio yet');
  }

  const { theme, skills, education, projects, links, ...profileFields } = profile;

  return {
    profile: profileFields,
    theme: theme ?? DEFAULT_THEME,
    skills,
    education,
    projects,
    links
  };
}

export async function updateProfile(data) {
  const id = await findProfileId();

  return prisma.profile.update({
    where: { id },
    data,
    select: profileSelect
  });
}

export async function updateTheme(data) {
  const profileId = await findProfileId();

  return prisma.themePreference.upsert({
    where: { profileId },
    update: data,
    create: { profileId, ...data },
    select: themeSelect
  });
}

async function loadSamplePortfolio() {
  const filePath = new URL('../../prisma/sample-portfolio.json', import.meta.url);
  return JSON.parse(await readFile(filePath, 'utf8'));
}

export async function resetPortfolio(mode) {
  const source = mode === 'sample' ? await loadSamplePortfolio() : EMPTY_PORTFOLIO;
  await replacePortfolio(source);
  return getPortfolio();
}

function withoutDatabaseFields(entries) {
  return entries.map(({ id: _id, position: _position, ...fields }) => fields);
}

export async function exportPortfolio() {
  const portfolio = await getPortfolio();

  return {
    version: 1,
    profile: portfolio.profile,
    skills: withoutDatabaseFields(portfolio.skills),
    education: withoutDatabaseFields(portfolio.education),
    projects: withoutDatabaseFields(portfolio.projects),
    links: withoutDatabaseFields(portfolio.links),
    theme: portfolio.theme
  };
}

export function exportFileName(fullName) {
  const slug = fullName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return `portfolio-${slug || 'student'}.json`;
}

export async function importPortfolio(body) {
  const data = parseWithSchema(importSchema, body, 'The file is not a valid portfolio');
  await replacePortfolio(data);
  return getPortfolio();
}