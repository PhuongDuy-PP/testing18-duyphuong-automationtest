import { defineConfig } from '@playwright/test';
import { env } from './utils/env.js';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 4,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: env.baseURL,
    extraHTTPHeaders: { tokenCybersoft: env.tokenCybersoft },
  },
});
