import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { inflateSync } from 'node:zlib'

function pixels(png) {
  let offset = 8; let width; let height; let channels; const chunks = []
  while (offset < png.length) {
    const length = png.readUInt32BE(offset); const type = png.toString('ascii', offset + 4, offset + 8)
    const data = png.subarray(offset + 8, offset + 8 + length)
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); channels = data[9] === 6 ? 4 : 3; assert.equal(data[8], 8) }
    if (type === 'IDAT') chunks.push(data)
    offset += length + 12
  }
  const raw = inflateSync(Buffer.concat(chunks)); const stride = width * channels
  const result = Buffer.alloc(height * stride)
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)]
    for (let x = 0; x < stride; x++) {
      const i = y * stride + x; const a = x >= channels ? result[i - channels] : 0
      const b = y ? result[i - stride] : 0; const c = y && x >= channels ? result[i - stride - channels] : 0
      const p = a + b - c; const pa = Math.abs(p - a); const pb = Math.abs(p - b); const pc = Math.abs(p - c)
      const predictor = filter === 1 ? a : filter === 2 ? b : filter === 3 ? Math.floor((a + b) / 2) : filter === 4 ? (pa <= pb && pa <= pc ? a : pb <= pc ? b : c) : 0
      result[i] = (raw[y * (stride + 1) + x + 1] + predictor) & 255
    }
  }
  return { data: result, channels }
}
function warmPixels(png) {
  const { data, channels } = pixels(png); let count = 0
  for (let i = 0; i < data.length; i += channels) if (data[i] > data[i + 2] * 1.35 && data[i] > 95) count++
  return count
}

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href)
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'] })
const baseURL = process.env.PORTAL_URL || 'http://127.0.0.1:4175/'
let passed = 0
let failed = 0
const region = page => page.getByRole('region', { name: 'La corriente: observa y experimenta' })
const toggle = page => region(page).getByRole('button', { name: /^(Cerrar|Abrir) interruptor$/ })
async function check(name, run, options = {}) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, ...options })
  page.setDefaultTimeout(5000)
  await page.addInitScript(() => {
    window.__gpuDraws = 0
    for (const name of ['drawElements', 'drawArrays']) {
      const original = WebGL2RenderingContext.prototype[name]
      WebGL2RenderingContext.prototype[name] = function (...args) { window.__gpuDraws++; return original.apply(this, args) }
    }
  })
  const errors = []
  const external = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('request', request => { if (/^https?:/.test(request.url()) && !request.url().startsWith(baseURL)) external.push(request.url()) })
  try {
    await run(page)
    assert.deepEqual(errors, [], 'No app crashes')
    assert.deepEqual(external, [], 'No external models, fonts, environments or resource fetches')
    console.log(`PASS ${name}`); passed++
  } catch (error) { console.error(`FAIL ${name}: ${error.stack}\nRuntime errors: ${JSON.stringify(errors)}`); failed++ }
  finally { await page.close() }
}
async function load(page) {
  await page.goto(`${baseURL}#aprende`)
  await region(page).scrollIntoViewIfNeeded()
  await region(page).locator('canvas').waitFor({ timeout: 8000 })
  await region(page).locator('.current-stage[aria-busy="false"]').waitFor({ timeout: 8000 })
  await page.waitForTimeout(100)
}
// Screenshots read the public rendered pixels; no React/Fiber internals or test-only state.
async function shot(page) {
  const canvas = region(page).locator('canvas')
  await canvas.scrollIntoViewIfNeeded()
  const clip = await canvas.boundingBox()
  return page.screenshot({ clip })
}
await check('Real WebGL pixels, finite physical switch, warm lamp and demand idle', async page => {
  const sceneRequests = []
  page.on('request', request => { if (/CurrentScene/.test(request.url())) sceneRequests.push(request.url()) })
  await page.setViewportSize({ width: 1440, height: 240 })
  await page.goto(`${baseURL}#aprende`)
  await page.waitForTimeout(150)
  assert.equal(sceneRequests.length, 0, 'GPU scene is not requested while the reserved stage is far below the viewport')
  await page.setViewportSize({ width: 1440, height: 1000 })
  await load(page)
  assert.ok(sceneRequests.length > 0, 'Scene is imported on approach')
  const open = await shot(page)
  assert.ok(open.length > 12000 && warmPixels(open) > 300, 'Apparatus contains rendered metal, not a flat canvas')
  assert.ok(open.equals(await shot(page)), 'Open idle scene is stable')
  const idleDraws = await page.evaluate(() => window.__gpuDraws)
  await page.waitForTimeout(120)
  assert.equal(await page.evaluate(() => window.__gpuDraws), idleDraws, 'Demand mode does not redraw an open idle bench')
  await toggle(page).click()
  await page.waitForTimeout(320)
  const closed = await shot(page)
  assert.ok(!open.equals(closed), 'Physical geometry and lamp change rendered pixels')
  assert.ok(warmPixels(closed) > warmPixels(open) + 50, 'Warm filament/local illumination adds visibly warm pixels')
  assert.ok(closed.equals(await shot(page)), 'Finite switch settles; no idle loop')
  const settledDraws = await page.evaluate(() => window.__gpuDraws)
  await page.waitForTimeout(120)
  assert.equal(await page.evaluate(() => window.__gpuDraws), settledDraws, 'Closed apparatus without current has no continuous work')
  assert.match(await region(page).getByRole('status').innerText(), /Circuito cerrado.*encendida/s)
  await toggle(page).click()
  await page.waitForTimeout(320)
  assert.ok(open.equals(await shot(page)), 'Opening returns to the unlit apparatus')
})
await check('Optional explanatory current, independent pause, keyboard and live reduced motion', async page => {
  await load(page)
  await toggle(page).focus(); await page.keyboard.press('Enter')
  assert.equal(await toggle(page).getAttribute('aria-pressed'), 'true')
  const layer = region(page).getByRole('button', { name: /Mostrar corriente|Ocultar corriente/ })
  assert.equal(await layer.getAttribute('aria-pressed'), 'false')
  await layer.click()
  const a = await shot(page)
  await page.waitForTimeout(160)
  assert.ok(!a.equals(await shot(page)), 'Enabled closed-current layer moves')
  await region(page).getByRole('button', { name: 'Pausar movimiento', exact: true }).click()
  await page.waitForTimeout(100)
  const paused = await shot(page)
  assert.ok(paused.equals(await shot(page)), 'Pause stops frames without opening')
  assert.equal(await toggle(page).getAttribute('aria-pressed'), 'true')
  const pausedDraws = await page.evaluate(() => window.__gpuDraws)
  await page.waitForTimeout(100)
  assert.equal(await page.evaluate(() => window.__gpuDraws), pausedDraws, 'Paused scene performs no continuous rendering')
  await region(page).getByRole('button', { name: 'Reanudar movimiento', exact: true }).click()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForTimeout(150)
  const reduced = await shot(page)
  assert.ok(reduced.equals(await shot(page)), 'Live reduced motion stops circulation')
  assert.match(await region(page).getByRole('status').innerText(), /sin animación/)
  await toggle(page).focus(); await page.keyboard.press('Space')
  assert.match(await region(page).getByRole('status').innerText(), /Circuito abierto.*apagada/s)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await toggle(page).click()
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForTimeout(200)
  const offscreen = await page.evaluate(() => window.__gpuDraws)
  await page.waitForTimeout(120)
  assert.equal(await page.evaluate(() => window.__gpuDraws), offscreen, 'Offscreen current does not render')
  await region(page).locator('canvas').scrollIntoViewIfNeeded()
  await page.waitForTimeout(120)
  assert.ok(await page.evaluate(() => window.__gpuDraws) > offscreen, 'Current resumes when the apparatus is visible')
  // Synthetic visibilitychange validates the gate, not real OS tab backgrounding.
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await page.waitForTimeout(100)
  const hidden = await page.evaluate(() => window.__gpuDraws)
  await page.waitForTimeout(120)
  assert.equal(await page.evaluate(() => window.__gpuDraws), hidden, 'Hidden-document gate stops drawing')
})
await check('No WebGL: honest photo, technical model, same keyboard and pause controls', async page => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === 'webgl' || type === 'webgl2') return null
      return original.call(this, type, ...args)
    }
  })
  await page.goto(`${baseURL}#aprende`)
  await region(page).scrollIntoViewIfNeeded()
  await region(page).getByText(/Vista 3D no disponible/).waitFor()
  assert.equal(await region(page).locator('canvas').count(), 0)
  assert.ok(await region(page).getByRole('img', { name: /Fotografía de referencia/ }).isVisible())
  await toggle(page).focus(); await page.keyboard.press('Enter')
  assert.match(await region(page).getByRole('img', { name: /Modelo de corriente/ }).getAttribute('aria-label'), /cerrado/)
  await region(page).getByRole('button', { name: 'Mostrar corriente', exact: true }).click()
  await region(page).getByRole('button', { name: 'Pausar movimiento', exact: true }).click()
  assert.equal(await toggle(page).getAttribute('aria-pressed'), 'true')
  await toggle(page).focus(); await page.keyboard.press('Space')
  assert.match(await region(page).getByRole('status').innerText(), /Circuito abierto/)
})
await check('GPU context loss is terminal fallback, route remount is usable', async page => {
  await load(page)
  await region(page).locator('canvas').evaluate(canvas => canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext())
  await region(page).getByText(/Vista 3D no disponible/).waitFor()
  assert.equal(await region(page).locator('canvas').count(), 0)
  await toggle(page).click()
  assert.match(await region(page).getByRole('status').innerText(), /Circuito cerrado/)
  await page.getByRole('link', { name: 'Explorar Componentes', exact: true }).click()
  assert.equal(await page.locator('.current-experience canvas').count(), 0)
  await page.goto(`${baseURL}#aprende`)
  await region(page).scrollIntoViewIfNeeded()
  await region(page).locator('canvas').waitFor()
  assert.equal(await toggle(page).getAttribute('aria-pressed'), 'false')
})
for (const width of [1440, 390, 768]) {
  await check(`Real apparatus captures and responsive bounds at ${width}px`, async page => {
    await load(page)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false)
    for (const state of ['open', 'closed']) {
      if (state === 'closed') { await toggle(page).click(); await page.waitForTimeout(300) }
      await region(page).screenshot({ path: `/tmp/brujula-motion-session/three-${width}-${state}-pilot.png` })
      await page.screenshot({ path: `/tmp/brujula-motion-session/three-${width}-${state}-page.png`, fullPage: true })
    }
  }, { viewport: { width, height: 1000 }, reducedMotion: 'reduce' })
}
await browser.close()
console.log(`Current 3D checks: ${passed} passed, ${failed} failed`)
process.exitCode = failed ? 1 : 0
