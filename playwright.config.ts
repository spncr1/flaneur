import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:3118' },
  projects: [
    { name: 'mobile', use: { ...devices['iPhone 13'], browserName: 'chromium', channel: 'chrome' } },
    { name: 'desktop', use: { browserName: 'chromium', channel: 'chrome', viewport: { width: 1440, height: 900 } } }
  ],
  webServer: { command: 'npm run dev -- --hostname 127.0.0.1 --port 3118', url: 'http://127.0.0.1:3118', reuseExistingServer: !process.env.CI, timeout: 120_000 }
});
