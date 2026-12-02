import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:3129',
    trace: 'on',
    launchOptions: process.env.CHROMIUM_EXECUTABLE ? {
      executablePath: process.env.CHROMIUM_EXECUTABLE,
      args: ['--no-zygote', '--single-process'],
    } : {},
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3129',
    url: 'http://127.0.0.1:3129/products',
    reuseExistingServer: false,
  },
});
