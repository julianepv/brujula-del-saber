import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

// Supply a temporary Playwright installation; the portal adds no test dependency.
const modulePath = process.env.PLAYWRIGHT_MODULE
if (!modulePath) throw new Error('Set PLAYWRIGHT_MODULE to playwright/index.mjs')
const { chromium } = await import(pathToFileURL(modulePath).href)
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] })
const baseURL = process.env.PORTAL_URL || 'http://127.0.0.1:4173/'
const sections = [
  ['inicio', 'Inicio', 'Mecánica Clásica'],
  ['aprende', 'Aprende', 'Aprende'],
  ['laboratorio', 'Laboratorio', 'Laboratorio'],
  ['practica', 'Práctica', 'Práctica'],
  ['evaluacion', 'Evaluación', 'Evaluación'],
]
let passed = 0
let failed = 0

async function check(name, callback, viewport = { width: 1440, height: 1000 }) {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' })
  page.setDefaultTimeout(3500)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  try {
    await callback(page)
    assert.deepEqual(errors, [], 'No browser runtime errors')
    console.log(`PASS ${name}`)
    passed++
  } catch (error) {
    console.error(`FAIL ${name}: ${error.message}`)
    failed++
  } finally {
    await page.close()
  }
}

const mainNav = page => page.getByRole('navigation', { name: 'Navegación principal' })
const heading = (page, name) => page.getByRole('heading', { level: 1, name, exact: true })

await check('Inicio: brand, five destinations and the supplied cover image', async page => {
  await page.goto(baseURL)
  await heading(page, 'Mecánica Clásica').waitFor()
  assert.equal(await page.title(), 'La Brújula del Saber · Mecánica Clásica')
  assert.equal(await mainNav(page).getByRole('link').count(), 5)
  const cover = page.locator('main img[src="/images/fisica-encabezado.webp"]')
  assert.equal(await cover.evaluate(async image => {
    await image.decode()
    return image.naturalWidth === 2560 && image.naturalHeight === 1463 && Boolean(image.alt)
  }), true)
  const map = page.getByRole('navigation', { name: 'Mapa de exploración' })
  assert.deepEqual(await map.getByRole('link').evaluateAll(links => links.map(link => link.getAttribute('href'))),
    sections.slice(1).map(([id]) => `#${id}`))
  for (const [id, label] of sections) {
    assert.equal(await mainNav(page).getByRole('link', { name: label, exact: true }).getAttribute('href'), `#${id}`)
  }
  await page.getByRole('link', { name: 'Ir a Aprende', exact: true }).click()
  await heading(page, 'Aprende').waitFor()
})

await check('Course sections: direct links, active navigation, and honest empty states', async page => {
  for (const [id, label] of sections.slice(1)) {
    await page.goto(`${baseURL}#${id}`)
    await heading(page, label).waitFor()
    assert.equal(await mainNav(page).getByRole('link', { name: label, exact: true }).getAttribute('aria-current'), 'page')
    assert.equal(await page.getByText('Sin contenido publicado', { exact: true }).count(), 1)
    assert.equal(await page.locator('main iframe, main form').count(), 0)
    assert.doesNotMatch(await page.locator('body').innerText(), /electricidad|circuitos? eléctricos?|PhET|Wayground|Genially|Google Forms/i)
  }
})

for (const width of [390, 768, 1440]) {
  await check(`Responsive ${width}px: all five pages fit without horizontal overflow`, async page => {
    for (const [id, , title] of sections) {
      await page.goto(`${baseURL}#${id}`)
      await heading(page, title).waitFor()
      assert.equal(await page.getByRole('main').count(), 1)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)
      assert.equal(overflow, false, id)
    }
  }, { width, height: 900 })
}

await check('Mobile navigation: open, dismiss, choose a destination', async page => {
  await page.goto(baseURL)
  const toggle = page.getByRole('button', { name: 'Abrir menú', exact: true })
  await toggle.click()
  const learn = mainNav(page).getByRole('link', { name: 'Aprende', exact: true })
  await learn.focus()
  await page.keyboard.press('Escape')
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
  assert.equal(await toggle.evaluate(el => el === document.activeElement), true)
  await toggle.click()
  await learn.click()
  await heading(page, 'Aprende').waitFor()
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
}, { width: 390, height: 900 })

await check('Keyboard: skip link, heading focus, and browser history', async page => {
  await page.goto(baseURL)
  await page.keyboard.press('Tab')
  assert.equal(await page.locator(':focus').innerText(), 'Saltar al contenido')
  await page.keyboard.press('Enter')
  assert.equal(await page.locator(':focus').evaluate(node => node.tagName), 'MAIN')
  await mainNav(page).getByRole('link', { name: 'Aprende', exact: true }).click()
  await heading(page, 'Aprende').waitFor()
  assert.equal(await page.locator(':focus').evaluate(node => node.tagName), 'H1')
  await mainNav(page).getByRole('link', { name: 'Práctica', exact: true }).click()
  await heading(page, 'Práctica').waitFor()
  await page.goBack()
  await heading(page, 'Aprende').waitFor()
  assert.equal(new URL(page.url()).hash, '#aprende')
})

await browser.close()
console.log(`Portal checks: ${passed} passed, ${failed} failed`)
process.exitCode = failed ? 1 : 0
