// Genera le anteprime (prima schermata) usate dalla pagina indice "/".
// Uso: con il server attivo, node scripts/previews.mjs
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')

const BASE = process.env.BASE_URL ?? 'http://localhost:4173'
const browser = await chromium.launch()
const sizes = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
}
for (const [name, opts] of Object.entries(sizes)) {
  const ctx = await browser.newContext(opts)
  const page = await ctx.newPage()
  for (const n of [1, 2, 3, 4]) {
    await page.goto(`${BASE}/mockup-${n}?clean`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(300)
    await page.screenshot({ path: `public/previews/mockup-${n}-${name}.jpg`, type: 'jpeg', quality: 82 })
    console.log('✓', name, n)
  }
  await ctx.close()
}
await browser.close()
