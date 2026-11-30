import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PORT ?? 3000);
const BASE_URL = `http://localhost:${PORT}`;
const isCI = !!process.env.CI;

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  /* Fail the CI build if `test.only` was accidentally left in the source code. */
  forbidOnly: isCI,
  /* Retry on CI only, so flaky tests show up as "flaky" in the report instead of failing silently. */
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  /* `list` for readable local output, `github` for PR annotations, `html` for the detailed report. */
  reporter: isCI
    ? [['github'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'on-failure' }]],

  use: {
    baseURL: BASE_URL,
    /* Failure artifacts: everything needed to debug a failure without re-running it. */
    trace: 'retain-on-first-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* A single browser keeps the feedback loop fast. Add more projects only when you need them. */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  /* Start the local demo application before running the tests. */
  webServer: {
    command: 'node scripts/serve.mjs',
    url: BASE_URL,
    env: { PORT: String(PORT) },
    reuseExistingServer: !isCI,
  },
});
