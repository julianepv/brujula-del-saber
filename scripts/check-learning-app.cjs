// State + actual React SSR checks; deliberately not a browser/event simulator.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');

for (const extension of ['.ts', '.tsx']) {
  require.extensions[extension] = (module, filename) => {
    const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX,
        target: ts.ScriptTarget.ES2023, esModuleInterop: true },
      fileName: filename,
    });
    module._compile(outputText, filename);
  };
}
require.extensions['.css'] = () => {};
// Source imports use Node's normal resolver; no generated files.
const { createLearningState, learningReducer, stages } = require('../src/learning/journey.ts');
const { LearningPortal } = require('../src/components/learning/LearningPortal.tsx');
const App = require('../src/App.tsx').default;
const render = (state) => renderToStaticMarkup(React.createElement(LearningPortal, {
  state, dispatch: () => {}, headingRef: { current: null }, mainRef: { current: null },
}));
const step = (state, ...events) => events.reduce(learningReducer, state);
const go = (hash) => ({ type: 'navigate', hash });
const select = (answer) => ({ type: 'answer', answer });
const submit = { type: 'submit-answer' };
const initial = (hash = '#concepto') => createLearningState(hash);
const has = (html, text) => assert.ok(html.includes(text), `Missing visible markup/text: ${text}`);
const control = (html, tag, id) => {
  const match = html.match(new RegExp(`<${tag}\\b[^>]*\\bid="${id}"[^>]*>`));
  assert.ok(match, `Missing ${tag}#${id}`);
  return match[0];
};
let count = 0;
function test(name, run) {
  run();
  count += 1;
  console.log(`PASS ${count}: ${name}`);
}

test('the branded Classical Mechanics cover uses the provided image', () => {
  const html = renderToStaticMarkup(React.createElement(App));
  has(html, 'La Brújula'); has(html, 'del Saber'); has(html, '/images/compass-logo.webp');
  assert.match(html, /<h1\b[^>]*>\s*Mecánica\s+(?:<[^>]+>)*Clásica/);
  const heroPath = '/images/fisica-encabezado.webp';
  has(html, `src="${heroPath}"`);
  assert.deepEqual(fs.readFileSync(path.join(root, 'public', heroPath)), fs.readFileSync(path.join(root, 'fisica-encabezado.webp')));
  assert.equal((html.match(/<main\b/g) || []).length, 1);
  assert.doesNotMatch(html, /electricidad|circuit-hero/i);
});
test('the cover leads to a named map with the four course sections in order', () => {
  const html = renderToStaticMarkup(React.createElement(App));
  assert.match(html, /href="#aprende"[^>]*>Ir a Aprende/);
  const map = html.match(/<nav\b[^>]*aria-labelledby="sections-title"[^>]*>(.*?)<\/nav>/)?.[1];
  assert.ok(map, 'Home includes a separately named course map');
  has(map, 'id="sections-title">Mapa de exploración</h2>');
  const destinations = [...map.matchAll(/<a\b[^>]*href="(#[^"]+)"/g)].map(([, href]) => href);
  assert.deepEqual(destinations, ['#aprende', '#laboratorio', '#practica', '#evaluacion']);
  assert.equal((map.match(/<li\b/g) || []).length, 4);
});
test('five destinations stay public and the four course sections have no published content', () => {
  const destinations = { inicio: 'Inicio', aprende: 'Aprende', laboratorio: 'Laboratorio', practica: 'Práctica', evaluacion: 'Evaluación' };
  try {
    for (const [id, title] of Object.entries(destinations)) {
      global.window = { location: { hash: `#${id}` } };
      const html = renderToStaticMarkup(React.createElement(App));
      const nav = html.match(/<nav\b[^>]*aria-label="Navegación principal"[^>]*>(.*?)<\/nav>/)?.[1];
      assert.ok(nav);
      assert.equal((nav.match(/<a\b/g) || []).length, 5);
      assert.match(nav, new RegExp(`<a(?=[^>]*href="#${id}")(?=[^>]*aria-current="page")[^>]*>${title}</a>`));
      assert.doesNotMatch(html, /<iframe\b|electricidad|circuitos? eléctricos?|PhET|Wayground|Genially|Google Forms/i);
      if (id !== 'inicio') {
        assert.match(html, new RegExp(`<h1\\b[^>]*>${title}</h1>`));
        has(html, 'Sin contenido publicado');
      }
    }
  } finally {
    delete global.window;
  }
});
test('all stage deep links render their public heading and active anchor', () => {
  for (const stage of stages) {
    const html = render(initial(`#${stage.id}`));
    has(html, stage.title);
    has(control(html, 'a', `nav-${stage.id}`), 'aria-current="step"');
    has(html, `href="#${stage.id}"`);
  }
});
test('unknown/empty hashes fall back; skip preserves stage and requests main focus', () => {
  for (const hash of ['', '#unknown', '#%']) has(render(initial(hash)), 'Todo empieza con un camino');
  has(render(initial('#contenido')), 'Todo empieza con un camino');
  const state = step(initial('#practica'), go('#contenido'));
  has(render(state), 'Una respuesta, una explicación');
  assert.equal(state.focusTarget, 'main');
  assert.equal(step(state, go('#observacion')).focusTarget, 'heading');
});
test('navigation/back sequences update location, never progress', () => {
  const state = step(initial(), go('#observacion'), go('#practica'), go('#observacion'));
  const html = render(state);
  has(html, 'Etapa 2 de 5 · Observar');
  has(html, '0 de 5 etapas revisadas · demo local');
  has(control(html, 'progress', 'progreso'), 'value="0"');
});
test('explicit review is idempotent, reaches 5/5, and resets on reload', () => {
  let state = initial();
  for (const stage of stages) {
    state = step(state, go(`#${stage.id}`), { type: 'review' }, { type: 'review' });
    has(control(render(state), 'button', `revisar-${stage.id}`), 'disabled=""');
    has(render(state), 'Revisado en esta demo');
  }
  has(render(state), '5 de 5 etapas revisadas · demo local');
  has(control(render(state), 'progress', 'progreso'), 'value="5"');
  has(render(initial()), '0 de 5 etapas revisadas · demo local');
});
test('switch is reversible: diagram, pressed state, action and explanation', () => {
  const open = render(initial());
  has(control(open, 'button', 'interruptor'), 'aria-pressed="false"');
  has(open, 'Cerrar interruptor'); has(open, 'Circuito abierto · bombilla apagada · corriente interrumpida');
  has(control(open, 'line', 'palanca'), 'y2="69"');
  const closedState = step(initial(), { type: 'toggle-circuit' });
  const closed = render(closedState);
  has(control(closed, 'button', 'interruptor'), 'aria-pressed="true"');
  has(control(closed, 'svg', 'circuito'), 'data-closed="true"');
  has(control(closed, 'line', 'palanca'), 'y2="105"');
  has(closed, 'Abrir interruptor'); has(closed, 'Circuito cerrado · bombilla encendida · corriente en el lazo');
  assert.equal(render(step(closedState, { type: 'toggle-circuit' })), open);
});
test('blank quiz gives inline guidance, with editable choices and first-option focus request', () => {
  const state = step(initial('#practica'), submit);
  const html = render(state);
  has(html, 'Elige una respuesta antes de comprobar.');
  assert.ok(!control(html, 'input', 'respuesta-cerrado').includes('disabled'));
  assert.equal(state.focusTarget, 'answer');
});
test('correct answer explains the relationship and locks duplicate submissions', () => {
  const state = step(initial('#practica'), select('cerrado'), submit);
  const html = render(state);
  has(html, '¡Bien razonado! Con el interruptor cerrado hay un camino continuo: circula corriente y la bombilla enciende. Sigue a la autoevaluación y explica esta relación con tus palabras.');
  has(control(html, 'button', 'comprobar'), 'disabled=""');
  has(control(html, 'input', 'respuesta-cerrado'), 'checked=""');
  has(control(html, 'input', 'respuesta-cerrado'), 'disabled=""');
  assert.equal(render(step(state, submit, select('abierto'), { type: 'retry' })), html);
});
test('first wrong gives hint; duplicate submission cannot consume retry', () => {
  const state = step(initial('#practica'), select('abierto'), submit);
  const html = render(state);
  has(html, 'Todavía no. Pista: sigue el cable desde un polo de la pila. ¿La separación del interruptor permite volver al otro polo? Vuelve a intentarlo.');
  has(html, 'Volver a intentar');
  has(control(html, 'input', 'respuesta-abierto'), 'disabled=""');
  assert.equal(render(step(state, submit, select('cerrado'))), html);
});
test('retry clears selection and reenables choices without enabling a double submit', () => {
  const state = step(initial('#practica'), select('sin-pila'), submit, { type: 'retry' });
  const html = render(state);
  has(html, 'Elige de nuevo; puedes revisar el circuito antes de responder.');
  for (const answer of ['cerrado', 'abierto', 'sin-pila']) {
    const input = control(html, 'input', `respuesta-${answer}`);
    assert.ok(!input.includes('checked=') && !input.includes('disabled='));
  }
  has(control(html, 'button', 'comprobar'), 'disabled=""');
  assert.ok(!html.includes('id="reintentar"'));
  assert.equal(state.focusTarget, 'answer');
});
test('second wrong gives explanation and next step, no score', () => {
  const state = step(initial('#practica'), select('abierto'), submit, { type: 'retry' }, select('sin-pila'), submit);
  const html = render(state);
  has(html, 'Vamos paso a paso: la pila aporta energía, pero solo un camino cerrado permite la corriente. Al abrir el interruptor, la bombilla se apaga. Revisa la observación y después continúa a la autoevaluación; no hay calificación en esta demo.');
  assert.equal(render(step(state, submit, { type: 'retry' })), html);
});
test('correct retry encourages and explains just like immediate success', () => {
  const state = step(initial('#practica'), select('sin-pila'), submit, { type: 'retry' }, select('cerrado'), submit);
  has(render(state), '¡Bien razonado! Con el interruptor cerrado hay un camino continuo: circula corriente y la bombilla enciende.');
});
test('practice result, switch, and reviewed progress survive stage unmounts', () => {
  const state = step(initial(), { type: 'toggle-circuit' }, { type: 'review' }, go('#practica'), select('abierto'), submit);
  const html = render(state);
  assert.equal(render(step(state, go('#cierre'), go('#practica'))), html);
  const concept = render(step(state, go('#concepto')));
  has(concept, 'Abrir interruptor'); has(concept, '1 de 5 etapas revisadas · demo local');
  has(control(concept, 'button', 'revisar-concepto'), 'disabled=""');
});
test('unfinished answers and retry guidance also survive navigation', () => {
  const selected = step(initial('#practica'), select('sin-pila'));
  const hint = step(selected, submit);
  const retry = step(hint, { type: 'retry' });
  for (const state of [selected, hint, retry]) {
    assert.equal(render(step(state, go('#observacion'), go('#practica'))), render(state));
  }
});
test('confidence blank gets guidance and first-option focus request', () => {
  const state = step(initial('#autoevaluacion'), { type: 'request-guidance' });
  has(render(state), 'Selecciona cómo te sientes para recibir una orientación.');
  assert.equal(state.focusTarget, 'confidence');
});
test('all confidence options provide contextual next steps and persist navigation', () => {
  const guidance = {
    apoyo: 'Puedes avanzar a tu ritmo. Vuelve a Comprender y recorre el cable con el dedo; después abre y cierra el interruptor en el esquema local.',
    practicando: 'Vas construyendo la idea. Repite la observación y explica por qué una interrupción apaga la bombilla antes del cierre.',
    listo: 'Buen punto de partida. Antes del formulario final, explica sin mirar cómo cambian la corriente y la bombilla al abrir el interruptor.',
  };
  for (const [confidence, text] of Object.entries(guidance)) {
    const state = step(initial('#autoevaluacion'), { type: 'confidence', confidence }, { type: 'request-guidance' });
    const html = render(state);
    has(html, text); has(control(html, 'input', `confianza-${confidence}`), 'checked=""');
    assert.equal(render(step(state, go('#cierre'), go('#autoevaluacion'))), html);
  }
});
test('resources are honest instructions, never fake external links or embeds', () => {
  const html = stages.map((s) => render(initial(`#${s.id}`))).join('');
  for (const platform of ['Canva', 'Genially', 'video e imagen', 'PhET', 'Wayground', 'Google Forms']) has(html, platform);
  has(html, 'Enlace del docente pendiente'); has(html, 'Esta demo no envía respuestas');
  assert.ok(!/<(?:iframe|embed)|href="https?:|<a[^>]*href="#"/.test(html));
  has(html, 'Al recargar se reinicia; no se guarda ni se envía.');
});
test('semantic structure and accessible public controls', () => {
  const html = render(initial('#practica'));
  has(html, 'href="#contenido"'); has(html, '<main'); has(html, '<nav'); has(html, '<fieldset');
  has(html, '<legend'); has(html, 'aria-live="polite"'); has(html, 'aria-describedby="retroalimentacion"');
  has(html, 'tabindex="-1"');
});
test('Spanish branded document identity and responsive/focus rules', () => {
  const document = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  has(document, 'lang="es"'); has(document, '<title>La Brújula del Saber · Mecánica Clásica</title>');
  assert.match(document, /<meta name="description" content="[^"\n]*[Mm]ecánica [Cc]lásica[^"\n]*"/);
  assert.match(document, /name="theme-color" content="#[0-9a-f]{6}"/i);
  assert.doesNotMatch(document, /electricidad/i);
  const css = fs.readFileSync(path.join(root, 'src/App.css'), 'utf8');
  for (const rule of ['max-width: 1150px', 'max-width: 760px', 'prefers-reduced-motion', ':focus-visible', 'scroll-margin-top']) has(css, rule);
  assert.ok(!document.includes('user-scalable=no'));
});
test('portal shell has hash cleanup, keyboard focus and an SSR-safe initial route', () => {
  const app = fs.readFileSync(path.join(root, 'src/portal/PortalApp.tsx'), 'utf8');
  has(app, "typeof window === 'undefined' ? '' : window.location.hash");
  has(app, "window.addEventListener('hashchange', navigate)");
  has(app, "return () => window.removeEventListener('hashchange', navigate)");
  has(app, 'heading?.focus({ preventScroll: true })');
  has(app, 'mainRef.current?.focus()');
  assert.ok(!/innerHTML|textContent|localStorage|sessionStorage|fetch\(/.test(app));
});
test('actual portal text and focus/control colors meet static AA contrast targets', () => {
  const css = fs.readFileSync(path.join(root, 'src/App.css'), 'utf8');
  const tokens = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[\da-f]{6})/gi)]
    .map((match) => [match[1], match[2]]));
  const luminance = (hex) => hex.slice(1).match(/../g).map((pair) => {
    const c = parseInt(pair, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }).reduce((sum, c, index) => sum + c * [0.2126, 0.7152, 0.0722][index], 0);
  const contrast = (a, b) => {
    const values = [luminance(a), luminance(b)].sort((x, y) => x - y);
    return (values[1] + 0.05) / (values[0] + 0.05);
  };
  for (const foreground of [tokens.ink, tokens.muted]) {
    for (const background of [tokens.paper, '#ffffff', '#f0eee5', tokens.soft, '#f0f3f5']) {
      assert.ok(contrast(foreground, background) >= 4.5, `${foreground} on ${background}`);
    }
  }
  for (const color of ['#8a4b00', '#8b959c']) {
    has(css, color);
    assert.ok(contrast(color, '#ffffff') >= 3, `${color} focus/control boundary`);
  }
  assert.ok(contrast('#ffffff', tokens.ink) >= 4.5);

  const portal = fs.readFileSync(path.join(root, 'src/portal/portal.css'), 'utf8');
  const copper = portal.match(/--p-copper:\s*(#[\da-f]{6})/i)?.[1];
  const paper = portal.match(/--p-paper:\s*(#[\da-f]{6})/i)?.[1];
  const cover = portal.match(/--cover-bg:\s*(#[\da-f]{6})/i)?.[1];
  const caption = portal.match(/--cover-caption:\s*(#[\da-f]{6})/i)?.[1];
  const accent = portal.match(/--cover-accent:\s*(#[\da-f]{6})/i)?.[1];
  assert.ok(copper && paper && cover && caption && accent, 'Course cover and section color values are present');
  for (const [foreground, background] of [[copper, paper], [paper, cover], [caption, cover], [accent, cover]]) {
    assert.ok(contrast(foreground, background) >= 4.5, `Small text ${foreground} on ${background}`);
  }
});
console.log(`\n${count}/${count} checks passed (reducer sequences + React SSR/static source, not browser interactions).`);
