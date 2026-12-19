import { readFile } from 'node:fs/promises';
import { prisma } from '../src/lib/prisma.js';
import { replacePortfolio } from '../src/services/portfolioWriter.js';

const filePath = new URL('./sample-portfolio.json', import.meta.url);
const samplePortfolio = JSON.parse(await readFile(filePath, 'utf8'));

await replacePortfolio(samplePortfolio);
console.log('Sample portfolio created');

await prisma.$disconnect();