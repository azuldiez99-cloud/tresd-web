import { defineConfig, devices } from '@playwright/test'
import 'dotenv/config'

const baseURL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // Equipo de desarrollo con poca RAM: un worker y timeouts holgados (la primera compilación de /admin
  // en `next dev` tarda minutos). En CI se usan valores normales.
  workers: 1,
  timeout: process.env.CI ? 60_000 : 300_000,
  expect: { timeout: process.env.CI ? 5_000 : 30_000 },
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
    navigationTimeout: process.env.CI ? 30_000 : 240_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'chromium' },
    },
  ],
  webServer: {
    command: 'pnpm dev',
    reuseExistingServer: true,
    url: baseURL,
    timeout: 300_000,
  },
})
