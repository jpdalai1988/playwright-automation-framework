import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  timeout: 30000,
  testDir: './tests',
  reporter: [['html', { open: 'never' }]],

  use: {
    trace: 'on-first-retry',
    baseURL: 'https://demoqa.com',
  },

  projects: [
    {
      name: 'chromium',
      testDir: './tests/ui',
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      testDir: './tests/ui',
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      testDir: './tests/ui',
      use: { browserName: 'webkit' },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: 'https://reqres.in',
        extraHTTPHeaders: {
          'Content-Type': 'application/json',
        },
      },
    },
  ],
});
