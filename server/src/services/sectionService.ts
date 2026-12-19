import { prisma } from '../lib/prisma.js';
import { HttpError } from '../errors.js';
import { parseWithSchema } from '../validation/validate.js';
import { orderSchema } from '../validation/schemas.js';
import { sections } from './sectionConfig.js';
import { findProfileId } from './portfolioService.js';

const byPosition = [{ position: 'asc' as const }, { id: 'asc' as const }];

export function getSection(name) {
  const section = sections[name];
  if (!section) {
    throw new HttpError(400, 'Unknown section. Use skills, education, projects or links');
  }
  return section;
}

function table(db, section) {
  return db[section.model];
}

async function findEntry(db, section, profileId, id) {
  const entry = await table(db, section).findFirst({
    where: { id, profileId },
    select: section.select
  });
  if (!entry) {
    throw new HttpError(404, `${section.label} not found`);
  }
  return entry;
}

async function checkUniqueSkill(db, profileId, name, ignoreId = undefined) {
  const existing = await db.skill.findFirst({
    where: {
      profileId,
      name: { equals: name, mode: 'insensitive' as const },
      ...(ignoreId ? { NOT: { id: ignoreId } } : {})
    },
    select: { id: true }
  });
  if (existing) {
    throw new HttpError(409, 'A skill with this name already exists');
  }
}

export async function listEntries(section) {
  const profileId = await findProfileId();
  return table(prisma, section).findMany({
    where: { profileId },
    select: section.select,
    orderBy: byPosition
  });
}

export async function getEntry(section, id) {
  const profileId = await findProfileId();
  return findEntry(prisma, section, profileId, id);
}

export async function createEntry(section, body) {
  const data = parseWithSchema(section.schema, body);
  const profileId = await findProfileId();

  return prisma.$transaction(async (tx) => {
    if (section.model === 'skill') {
      await checkUniqueSkill(tx, profileId, data.name);
    }

    const last = await table(tx, section).findFirst({
      where: { profileId },
      orderBy: { position: 'desc' },
      select: { position: true }
    });
    const position = last ? last.position + 1 : 0;

    return table(tx, section).create({
      data: { ...data, profileId, position },
      select: section.select
    });
  });
}

export async function updateEntry(section, id, body) {
  const profileId = await findProfileId();
  const existing = await findEntry(prisma, section, profileId, id);
  const { id: _entryId, position: _position, ...currentFields } = existing;

  const data = parseWithSchema(section.schema, { ...currentFields, ...body });

  if (section.model === 'skill') {
    await checkUniqueSkill(prisma, profileId, data.name, id);
  }

  return table(prisma, section).update({
    where: { id },
    data,
    select: section.select
  });
}

export async function deleteEntry(section, id) {
  const profileId = await findProfileId();
  const result = await table(prisma, section).deleteMany({ where: { id, profileId } });
  if (result.count === 0) {
    throw new HttpError(404, `${section.label} not found`);
  }
}

export async function reorderEntries(section, body) {
  const { ids } = parseWithSchema(orderSchema, body);
  const profileId = await findProfileId();

  return prisma.$transaction(async (tx) => {
    const entries = await table(tx, section).findMany({
      where: { profileId },
      select: { id: true }
    });
    const currentIds = entries.map((entry) => entry.id);

    const sameIds =
      ids.length === currentIds.length &&
      new Set(ids).size === ids.length &&
      ids.every((id) => currentIds.includes(id));

    if (!sameIds) {
      throw new HttpError(400, 'The order must contain every entry exactly once');
    }

    for (const [position, id] of ids.entries()) {
      await table(tx, section).update({ where: { id }, data: { position } });
    }

    return table(tx, section).findMany({
      where: { profileId },
      select: section.select,
      orderBy: byPosition
    });
  });
}