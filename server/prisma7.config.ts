import { loadEnvFile } from 'node:process';
import { defineConfig, env } from 'prisma/config';

if (!process.env.DATABASE_URL) {
  loadEnvFile();
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx --env-file=.env prisma/seed.ts'
  },
  datasource: {
    url: env('DATABASE_URL')
  }
});