import { prisma } from '../lib/prisma.js';
import { parseWithSchema } from '../validation/validate.js';
import { projectQuerySchema } from '../validation/schemas.js';
import { projectSelect } from './selects.js';
import { findProfileId } from './portfolioService.js';

const SORT_OPTIONS: any = {
  position: [{ position: 'asc' }, { id: 'asc' }],
  title: [{ title: 'asc' }, { id: 'asc' }],
  newest: [{ createdAt: 'desc' }, { id: 'desc' }]
};

export async function searchProjects(query) {
  const { search, technology, sort, page, pageSize } = parseWithSchema(projectQuerySchema, query);
  const profileId = await findProfileId();

  const where: any = {
    profileId,
    ...(search
      ? {
          OR: [
            { title: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } }
          ]
        }
      : {}),
    ...(technology ? { technologies: { has: technology } } : {})
  };

  const [data, total] = await prisma.$transaction([
    prisma.portfolioProject.findMany({
      where,
      select: projectSelect,
      orderBy: SORT_OPTIONS[sort],
      skip: (page - 1) * pageSize,
      take: pageSize
    }),
    prisma.portfolioProject.count({ where })
  ]);

  return { data, page, pageSize, total };
}