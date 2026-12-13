// Confronto visivo: cattura la home e (con --update) salva il riferimento.
// Uso: node scripts/visual.mjs <rotta> <nome> [--update]
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
const { chromium } = createRequire(import.meta.url)('playwright')
const [route = '/', name = 'home'] = process.argv.slice(2)
const update = process.argv.includes('--update')
const BASE = process.env.BASE_URL ?? 'http://localhost:5173'
const dir = update ? 'tests/visual/baseline' : process.env.OUT_DIR ?? 'tests/visual/current'
mkdirSync(dir, { recursive: true })
const browser = await chromium.launch()
const sizes = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
}
for (const [label, opts] of Object.entries(sizes)) {
  const ctx = await browser.newContext(opts)
  const page = await ctx.newPage()
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' })
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${dir}/${name}-${label}.png`, fullPage: true })
  console.log('✓', label, route)
  await ctx.close()
}
await browser.close()
