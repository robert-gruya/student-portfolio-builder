import { loadEnvFile } from 'node:process';
import { defineConfig } from 'vitest/config';

loadEnvFile();

const testDatabaseUrl = process.env.TEST_DATABASE_URL;

if (!testDatabaseUrl) {
  throw new Error('TEST_DATABASE_URL is required to run the tests');
}

if (testDatabaseUrl === process.env.DATABASE_URL) {
  throw new Error('TEST_DATABASE_URL must be different from DATABASE_URL');
}

export default defineConfig({
  test: {
    environment: 'node',
    globalSetup: './tests/globalSetup.ts',
    env: {
      DATABASE_URL: testDatabaseUrl
    },
    fileParallelism: false
  }
});