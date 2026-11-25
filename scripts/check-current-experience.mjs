import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

const modulePath = process.env.PLAYWRIGHT_MODULE
if (!modulePath) throw new Error('Set PLAYWRIGHT_MODULE to playwright/index.mjs')
const { chromium } = await import(pathToFileURL(modulePath).href)
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'] })
const baseURL = process.env.PORTAL_URL || 'http://127.0.0.1:4175/'
let passed = 0
let failed = 0
const titles = ['La corriente', 'Componentes', 'Abierto y Cerrado', 'V, I, R (Voltaje, Corriente y Resistencia)', 'Conductores', 'Series y Paralelos']

async function check(name, run, options = {}) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, ...options })
  page.setDefaultTimeout(3500)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  try {
    await page.goto(`${baseURL}#aprende`)
    await page.locator('.current-stage canvas').waitFor({ timeout: 8000 })
    await page.locator('.current-stage[aria-busy="false"]').waitFor({ timeout: 8000 })
    await run(page)
    assert.deepEqual(errors, [], 'No browser runtime errors')
    console.log(`PASS ${name}`)
    passed++
  } catch (error) {
    console.error(`FAIL ${name}: ${error.message}; runtime errors: ${JSON.stringify(errors)}; URL: ${page.url()}`)
    failed++
  } finally {
    await page.close()
  }
}
const pilot = page => page.getByRole('region', { name: 'La corriente: observa y experimenta' })
const waitFor = async (page, predicate) => page.waitForFunction(predicate)
const particlesRunning = () => [...document.querySelectorAll('.current-particle')].some(dot => dot.getAnimations().some(animation => animation.playState === 'running'))

await check('Electrical state, native keyboard, pause and rapid reversal', async page => {
  const section = pilot(page)
  await section.waitFor()
  await section.getByText('Ver esquema técnico', { exact: true }).click()
  await section.getByRole('button', { name: 'Mostrar corriente', exact: true }).click()
  const status = section.getByRole('status')
  const toggle = section.getByRole('button', { name: /^(Cerrar|Abrir) interruptor$/ })
  const lamp = section.locator('.current-lamp-light')
  const flow = section.locator('.current-flow')
  assert.match(await status.innerText(), /Circuito abierto.*No circula corriente.*apagada/s)
  assert.equal(await toggle.getAttribute('aria-pressed'), 'false')
  assert.equal(await flow.evaluate(node => getComputedStyle(node).opacity), '0')
  assert.equal(await lamp.evaluate(node => getComputedStyle(node).opacity), '0')
  assert.equal(await page.evaluate(particlesRunning), false)
  await toggle.focus()
  await page.keyboard.press('Enter')
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true')
  assert.match(await status.innerText(), /Circuito cerrado.*corriente.*encendida.*sin animación/s)
  assert.equal(await page.evaluate(particlesRunning), false, 'Keyboard changes use static arrows')
  await toggle.click()
  await toggle.click()
  await section.locator('.current-model').scrollIntoViewIfNeeded()
  await waitFor(page, particlesRunning)
  assert.equal(await lamp.evaluate(node => getComputedStyle(node).opacity), '1')
  const pause = section.getByRole('button', { name: /^(Pausar|Reanudar) movimiento$/ })
  await pause.click()
  assert.equal(await pause.getAttribute('aria-pressed'), 'true')
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true', 'Pause does not open the circuit')
  assert.match(await status.innerText(), /Movimiento pausado/)
  assert.equal(await page.evaluate(particlesRunning), false)
  await pause.click()
  await section.locator('.current-model').scrollIntoViewIfNeeded()
  await waitFor(page, particlesRunning)
  await toggle.focus()
  await page.keyboard.press('Space')
  assert.equal(await toggle.getAttribute('aria-pressed'), 'false')
  assert.equal(await page.evaluate(particlesRunning), false)
  assert.equal(await lamp.evaluate(node => getComputedStyle(node).opacity), '0')
  assert.equal(await flow.evaluate(node => getComputedStyle(node).opacity), '0')
  for (let index = 0; index < 7; index++) await toggle.click({ delay: 0 })
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true')
  await section.locator('.current-model').scrollIntoViewIfNeeded()
  await waitFor(page, particlesRunning)
  await toggle.click()
  assert.match(await status.innerText(), /Circuito abierto/)
  assert.equal(await page.evaluate(particlesRunning), false)
})

await check('Offscreen suspension and visible resume', async page => {
  await pilot(page).getByText('Ver esquema técnico', { exact: true }).click()
  await pilot(page).getByRole('button', { name: 'Mostrar corriente', exact: true }).click()
  const toggle = pilot(page).getByRole('button', { name: /^(Cerrar|Abrir) interruptor$/ })
  await toggle.click()
  await pilot(page).locator('.current-model').scrollIntoViewIfNeeded()
  await waitFor(page, particlesRunning)
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await waitFor(page, () => [...document.querySelectorAll('.current-particle')].every(dot => dot.getAnimations().every(animation => animation.playState === 'paused')))
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true')
  await pilot(page).locator('.current-model').scrollIntoViewIfNeeded()
  await waitFor(page, particlesRunning)
})

await check('Reduced motion retains static directions and electrical meaning', async page => {
  const section = pilot(page)
  await section.getByText('Ver esquema técnico', { exact: true }).click()
  await section.getByRole('button', { name: 'Mostrar corriente', exact: true }).click()
  await section.getByRole('button', { name: 'Cerrar interruptor', exact: true }).click()
  assert.match(await section.getByRole('status').innerText(), /Circuito cerrado.*encendida.*sin animación/s)
  assert.equal(await page.evaluate(particlesRunning), false)
  assert.equal(await section.locator('.current-flow').evaluate(node => getComputedStyle(node).opacity), '1')
  assert.equal(await section.locator('.current-lamp-light').evaluate(node => getComputedStyle(node).opacity), '1')
  assert.ok(await section.getByText(/modelo, no velocidad real/i).count())
}, { reducedMotion: 'reduce' })

for (const width of [1440, 390]) {
  await check(`Composition ${width}px: image, reserved size, six links and screenshots`, async page => {
    const section = pilot(page)
    await section.waitFor()
    for (const title of titles) assert.equal(await page.getByRole('link', { name: `Explorar ${title}`, exact: true }).count(), 1)
    assert.equal(await section.locator('a button').count(), 0)
    await section.getByText('Ver fotografía de referencia', { exact: true }).click()
    const image = section.getByRole('img', { name: /Fotografía de referencia/ })
    await image.scrollIntoViewIfNeeded()
    await image.evaluate(node => node.decode())
    assert.equal(await image.evaluate(node => node.complete && node.naturalWidth > 0 && Number(node.getAttribute('width')) > 0 && Number(node.getAttribute('height')) > 0), true)
    assert.ok(await section.getByText(/no responde al interruptor/i).count())
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false)
    await section.getByText('Ver fotografía de referencia', { exact: true }).click()
    await section.screenshot({ path: `/tmp/brujula-motion-session/three-${width}-open-pilot.png` })
    await page.screenshot({ path: `/tmp/brujula-motion-session/three-${width}-open-page.png`, fullPage: true })
    await section.getByRole('button', { name: 'Cerrar interruptor', exact: true }).click()
    await page.evaluate(() => window.scrollTo(0, 0))
    await section.screenshot({ path: `/tmp/brujula-motion-session/three-${width}-closed-pilot.png` })
    await page.screenshot({ path: `/tmp/brujula-motion-session/three-${width}-closed-page.png`, fullPage: true })
    await page.getByRole('link', { name: 'Explorar La corriente', exact: true }).click()
    await page.getByRole('heading', { name: 'La corriente', level: 1, exact: true }).waitFor()
    await pilot(page).waitFor()
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false)
    assert.ok(await page.getByText(/Genially.*enlace pendiente/i).count())
  }, { viewport: { width, height: 1000 }, reducedMotion: 'reduce' })
}

await check('Existing open/closed lesson and pending Genially preserved', async page => {
  await page.getByRole('link', { name: 'Explorar Abierto y Cerrado', exact: true }).click()
  await page.getByRole('button', { name: 'Cerrar interruptor', exact: true }).click()
  assert.ok(await page.getByText(/Circuito cerrado/).count())
  await page.getByRole('button', { name: 'Abrir interruptor', exact: true }).click()
  assert.ok(await page.getByText(/Circuito abierto/).count())
  assert.ok(await page.getByText(/Genially.*enlace pendiente/i).count())
  assert.equal(await page.locator('iframe').count(), 0)
})
await browser.close()
console.log(`Current experience checks: ${passed} passed, ${failed} failed`)
process.exitCode = failed ? 1 : 0
