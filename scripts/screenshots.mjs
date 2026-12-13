// Genera screenshot completi (desktop + mobile) di ogni mockup.
// Uso: npm run build && npm run preview (porta 4173) poi: node scripts/screenshots.mjs [mockup-1 ...]
import { createRequire } from 'node:module'
// Playwright: installalo con `npm i -D playwright && npx playwright install chromium`
// (oppure usa un'installazione globale impostando NODE_PATH).
const { chromium } = createRequire(import.meta.url)('playwright')
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE_URL ?? 'http://localhost:4173'
const OUT = process.env.OUT_DIR ?? 'screenshots'
const routes = process.argv.slice(2).length ? process.argv.slice(2) : ['mockup-1', 'mockup-2', 'mockup-3', 'mockup-4', 'index']
const viewports = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: Number(process.env.DSF ?? 1) },
  mobile: { width: 390, height: 844, deviceScaleFactor: Number(process.env.DSF_MOBILE ?? 2), isMobile: true, hasTouch: true },
}

mkdirSync(`${OUT}/desktop`, { recursive: true })
mkdirSync(`${OUT}/mobile`, { recursive: true })
const browser = await chromium.launch()
for (const [name, vp] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch })
  const page = await ctx.newPage()
  for (const r of routes) {
    const path = r === 'index' ? '/' : `/${r}`
    await page.goto(`${BASE}${path}?clean`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    // scorre la pagina per caricare eventuali immagini lazy
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)) } window.scrollTo(0, 0) })
    await page.waitForTimeout(400)
    await page.screenshot({ path: `${OUT}/${name}/${r}-${name}.png`, fullPage: true })
    console.log('✓', name, r)
  }
  await ctx.close()
}
await browser.close()
