import { chromium, devices } from '@playwright/test'
const b = await chromium.launch()
for (const base of ['http://192.168.100.12:3000', 'https://manicotti-cackle-concise.ngrok-free.dev']) {
  const ctx = await b.newContext({ ...devices['iPhone 13'], extraHTTPHeaders: { 'ngrok-skip-browser-warning': '1' } })
  const p = await ctx.newPage()
  try {
    await p.goto(base + '/materiales', { waitUntil: 'networkidle', timeout: 120000 })
    const imp = p.locator('#linea-imperial')
    await imp.scrollIntoViewIfNeeded(); await p.waitForTimeout(600)
    const alturas = await imp.locator('.acordeon-panel').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
    await imp.locator('.acordeon-boton').nth(2).tap(); await p.waitForTimeout(700)
    const abierta = await imp.locator('[aria-expanded=true]').getAttribute('aria-label')
    console.log(base, '→ alturas', alturas.join(','), '| tras un toque abierta:', abierta, '| url:', new URL(p.url()).search || '(sin ficha)')
  } catch (e) { console.log(base, '→ error:', e.message.split('\n')[0]) }
  await ctx.close()
}
await b.close()
