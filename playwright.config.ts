import { defineConfig, devices } from '@playwright/test';

const port = 3020;

export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: `http://127.0.0.1:${port}` },
  webServer: {
    command: `pnpm --filter @bam/web start --port ${port} --hostname 127.0.0.1`,
    url: `http://127.0.0.1:${port}/book`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    { name: 'iphone', use: { ...devices['iPhone 13'] } },
    { name: 'desktop-safari', use: { ...devices['Desktop Safari'] } },
  ],
});
