import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

// Supply a temporary Playwright installation; the portal adds no test dependency.
const modulePath = process.env.PLAYWRIGHT_MODULE
if (!modulePath) throw new Error('Set PLAYWRIGHT_MODULE to playwright/index.mjs')
const { chromium } = await import(pathToFileURL(modulePath).href)
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] })
const baseURL = process.env.PORTAL_URL || 'http://127.0.0.1:4173/'
const topics = [
  ['corriente', 'La corriente'],
  ['componentes', 'Componentes'],
  ['abierto-cerrado', 'Abierto y Cerrado'],
  ['vir', 'V, I, R (Voltaje, Corriente y Resistencia)'],
  ['conductores', 'Conductores'],
  ['series-paralelos', 'Series y Paralelos'],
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

await check('Inicio: purpose, real images and five navigable destinations', async page => {
  await page.goto(baseURL)
  await page.getByRole('heading', { level: 1, name: /Enciende tu curiosidad/i }).waitFor()
  const nav = page.getByRole('navigation', { name: 'Navegación principal' })
  for (const label of ['Inicio', 'Aprende', 'Laboratorio', 'Práctica', 'Evaluación']) {
    assert.equal(await nav.getByRole('link', { name: label, exact: true }).count(), 1)
  }
  assert.ok(await page.getByText(/duodécimo grado/i).count())
  const hero = page.locator('.home-hero img')
  assert.equal(await hero.evaluate(image => image.complete && image.naturalWidth > 0), true)
  await page.getByRole('link', { name: /Comienza a explorar/i }).click()
  await page.getByRole('heading', { level: 1, name: 'Aprende', exact: true }).waitFor()
})

await check('Aprende: all six public topic links and embedded Genially placeholders', async page => {
  for (const [id, title] of topics) {
    await page.goto(`${baseURL}#aprende`)
    await page.getByRole('link', { name: `Explorar ${title}`, exact: true }).click()
    assert.equal(new URL(page.url()).hash, `#aprende/${id}`)
    await page.getByRole('heading', { level: 1, name: title, exact: true }).waitFor()
    assert.ok(await page.getByText(/Genially.*enlace pendiente/i).count())
    assert.equal(await page.locator('iframe').count(), 0, 'No fabricated Genially URL')
  }
})

await check('Aprende: each conceptual check explains wrong and correct answers', async page => {
  const correctAnswers = ['Igual en ambos puntos.', 'La pila.', 'Se interrumpe la corriente y la lámpara se apaga.', 'La corriente se duplica.', 'Para aislar el conductor y evitar contactos no deseados.', 'El voltaje entre sus extremos.']
  for (let index = 0; index < topics.length; index++) {
    await page.goto(`${baseURL}#aprende/${topics[index][0]}`)
    const options = page.locator('.topic-answers').getByRole('button')
    const correct = options.filter({ hasText: correctAnswers[index] })
    const wrong = options.filter({ hasNotText: correctAnswers[index] })
    await wrong.click()
    const status = page.locator('.topic-feedback')
    assert.match(await status.innerText(), /Revisa la idea/)
    assert.ok((await status.innerText()).length > 50, 'Feedback includes an explanation')
    await correct.click()
    assert.match(await status.innerText(), /Exacto/)
    assert.equal(await correct.getAttribute('aria-pressed'), 'true')
    assert.equal(await wrong.getAttribute('aria-pressed'), 'false')
  }
})

await check('Circuit: open, close and reopen produce matching public status', async page => {
  await page.goto(`${baseURL}#aprende/abierto-cerrado`)
  const close = page.getByRole('button', { name: 'Cerrar interruptor', exact: true })
  await close.click()
  assert.ok(await page.getByText(/circuito cerrado/i).count())
  await page.getByRole('button', { name: 'Abrir interruptor', exact: true }).click()
  assert.ok(await page.getByText(/circuito abierto/i).count())
})

await check('Laboratorio: instructions, questions and user-activated inline PhET', async page => {
  await page.route('https://phet.colorado.edu/**', route => route.fulfill({ status: 200, contentType: 'text/html', body: '<html lang="es"><title>PhET test fixture</title><body>Embed fixture, not a real simulation.</body></html>' }))
  await page.goto(`${baseURL}#laboratorio`)
  await page.getByRole('heading', { level: 1, name: /Laboratorio/ }).waitFor()
  assert.ok(await page.getByText(/preguntas guía/i).count())
  assert.equal(await page.locator('iframe').count(), 0)
  await page.getByRole('button', { name: 'Cargar simulación PhET', exact: true }).click()
  const frame = page.locator('iframe')
  await frame.waitFor()
  assert.match(await frame.getAttribute('src'), /^https:\/\/phet\.colorado\.edu\//)
  assert.ok(await frame.getAttribute('title'))
  assert.equal(page.url().includes('#laboratorio'), true)
})

await check('Práctica: validation, wrong answer, retry and explanatory correct feedback', async page => {
  await page.goto(`${baseURL}#practica`)
  assert.ok(await page.getByText(/Wayground.*enlace pendiente/i).count())
  await page.getByRole('button', { name: 'Comprobar respuesta', exact: true }).click()
  assert.ok(await page.getByText(/selecciona|elige una respuesta/i).count())
  await page.getByRole('radio', { name: '0,5 A', exact: true }).check()
  await page.getByRole('button', { name: 'Comprobar respuesta', exact: true }).click()
  assert.match(await page.getByRole('status').innerText(), /invertiste la relación/)
  await page.getByRole('button', { name: 'Intentar de nuevo', exact: true }).click()
  await page.getByRole('radio', { name: '72 A', exact: true }).check()
  await page.getByRole('button', { name: 'Comprobar respuesta', exact: true }).click()
  assert.ok(await page.getByRole('status').innerText())
  await page.getByRole('button', { name: 'Intentar de nuevo', exact: true }).click()
  await page.getByRole('radio', { name: '2 A', exact: true }).check()
  await page.getByRole('button', { name: 'Comprobar respuesta', exact: true }).click()
  assert.match(await page.getByRole('status').innerText(), /2\s*A/)
  assert.equal(await page.locator('iframe').count(), 0)
})

await check('Evaluación: honest Google Forms placeholder, no fabricated submission', async page => {
  await page.goto(`${baseURL}#evaluacion`)
  await page.getByRole('heading', { level: 1, name: /Evaluación/ }).waitFor()
  assert.ok(await page.getByText(/Google Forms.*enlace pendiente/i).count())
  assert.equal(await page.locator('iframe').count(), 0)
  assert.equal(await page.getByRole('button', { name: /enviar|submit/i }).count(), 0)
  const checkbox = page.getByRole('checkbox').first()
  await checkbox.check()
  assert.equal(await checkbox.isChecked(), true)
  await checkbox.uncheck()
  assert.equal(await checkbox.isChecked(), false)
  await checkbox.check()
  await page.goto(`${baseURL}#aprende`)
  await page.getByRole('heading', { level: 1, name: 'Aprende', exact: true }).waitFor()
  await page.goto(`${baseURL}#evaluacion`)
  assert.equal(await page.getByRole('checkbox').first().isChecked(), false)
})

for (const width of [390, 768, 1440]) {
  await check(`Responsive ${width}px: all sections fit without horizontal overflow`, async page => {
    for (const route of ['inicio', 'aprende', 'aprende/vir', 'laboratorio', 'practica', 'evaluacion']) {
      await page.goto(`${baseURL}#${route}`)
      await page.getByRole('heading', { level: 1 }).waitFor()
      assert.equal(await page.getByRole('main').count(), 1, 'One main landmark per page')
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)
      assert.equal(overflow, false, route)
    }
    if (width === 390) {
      await page.getByRole('button', { name: 'Abrir menú', exact: true }).click()
      await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Aprende', exact: true }).click()
      assert.equal(await page.getByRole('button', { name: 'Abrir menú', exact: true }).getAttribute('aria-expanded'), 'false')
    }
  }, { width, height: 900 })
}

await check('Keyboard: skip link and route heading focus, browser history and deep links', async page => {
  await page.goto(baseURL)
  await page.keyboard.press('Tab')
  assert.match(await page.locator(':focus').innerText(), /contenido/i)
  await page.keyboard.press('Enter')
  const nav = page.getByRole('navigation', { name: 'Navegación principal' })
  await nav.getByRole('link', { name: 'Aprende', exact: true }).click()
  await page.getByRole('heading', { level: 1, name: 'Aprende', exact: true }).waitFor()
  assert.equal(await page.locator(':focus').evaluate(node => node.tagName), 'H1')
  await nav.getByRole('link', { name: 'Práctica', exact: true }).click()
  await page.goBack()
  assert.equal(new URL(page.url()).hash, '#aprende')
})

await browser.close()
console.log(`Portal checks: ${passed} passed, ${failed} failed`)
process.exitCode = failed ? 1 : 0
