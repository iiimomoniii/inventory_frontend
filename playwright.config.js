const { defineConfig, devices } = require('@playwright/test')

module.exports = defineConfig({
  testDir:       './tests',
  fullyParallel: false,
  retries:       1,
  timeout:       30000,
  reporter:      'html',
  globalSetup:   require.resolve('./tests/global-setup.js'),

  use: {
    baseURL:    'http://localhost:3000',
    screenshot: 'only-on-failure',
    video:      'off',
    // ไม่ใช้ storageState — inject sessionStorage ทุก test แทน
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
})