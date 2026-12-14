import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Test configuration:
 * - chromium-headless: default headless Chromium for standard tests
 * - chromium-headed: visible Chromium for tests tagged @headed (e.g., DuckDuckGo search)
 * - firefox: headless Firefox for tests tagged @firefox
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium-headless',
      grepInvert: /@headed|@firefox/,
      use: {
        ...devices['Desktop Chrome'],
        headless: true,
      },
    },
    {
      name: 'chromium-headed',
      grep: /@headed/,
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
      },
    },
    {
      name: 'firefox',
      grep: /@firefox/,
      use: {
        ...devices['Desktop Firefox'],
        headless: true,
      },
    },
  ],
});
