import { prisma } from '../src/lib/prisma.js';
import { resetPortfolio } from '../src/services/portfolioService.js';

await resetPortfolio('sample');
console.log('Sample portfolio created');

await prisma.$disconnect();