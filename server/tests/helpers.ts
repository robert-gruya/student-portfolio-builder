import { prisma } from '../src/lib/prisma.js';
import { resetPortfolio } from '../src/services/portfolioService.js';

export async function emptyDatabase() {
  await prisma.profile.deleteMany();
}

export async function useSamplePortfolio() {
  return resetPortfolio('sample');
}

export { prisma };