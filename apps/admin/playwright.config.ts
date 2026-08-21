import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: { baseURL: 'http://localhost:3014', trace: 'on-first-retry', channel: 'msedge', ...devices['Desktop Chrome'] },
  webServer: { command: 'pnpm exec next dev -p 3014', url: 'http://localhost:3014/login', reuseExistingServer: true, timeout: 120_000 },
});
