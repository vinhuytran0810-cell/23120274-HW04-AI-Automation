const { defineConfig, devices } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const path = require('node:path');

const features = ['FR-04', 'FR-10', 'FR-15'];
const browsers = ['chromium', 'firefox', 'webkit'];
const feature = process.env.HW04_FEATURE || 'all-features';
const browser = process.env.HW04_BROWSER || 'all-browsers';
if (feature !== 'all-features' && !features.includes(feature)) {
  throw new Error(`Unsupported HW04_FEATURE: ${feature}`);
}
if (browser !== 'all-browsers' && !browsers.includes(browser)) {
  throw new Error(`Unsupported HW04_BROWSER: ${browser}`);
}

// Capture the real invocation time once and inherit it in Playwright workers.
if (!process.env._HW04_RUN_CONTEXT) {
  const startedAt = new Date().toISOString();
  process.env._HW04_RUN_CONTEXT = JSON.stringify({
    startedAt,
    runId: `${startedAt.replace(/[:.]/g, '-')}-${randomUUID()}`,
  });
}
const { startedAt, runId } = JSON.parse(process.env._HW04_RUN_CONTEXT);
const reportFolder = path.join(__dirname, 'reports', browser, feature, runId);

module.exports = defineConfig({
  testDir: './tests',
  testMatch: feature === 'all-features'
    ? '**/*.spec.js'
    : `**/${feature}/**/*.spec.js`,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  forbidOnly: true,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  outputDir: path.join(__dirname, 'test-results', browser, feature, runId),
  reporter: [
    ['list'],
    ['html', {
      open: 'never',
      outputFolder: reportFolder,
      title: `Run by: 23120274 | Run started at: ${startedAt} | ${feature} | ${browser}`,
    }],
  ],
  metadata: {
    studentId: '23120274',
    runStartedAt: startedAt,
    feature,
    browser,
    runId,
  },
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ].filter((project) => browser === 'all-browsers' || project.name === browser),
  // Services are managed separately: automatically starting this backend resets SQLite.
});
