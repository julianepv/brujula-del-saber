/* Offline contract checks. No packages, browser, network or generated files. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const root = __dirname;
const files = ['01-ruta-guiada.html', '02-cuaderno-exploracion.html', '03-laboratorio-retos.html'];
const stages = ['concepto', 'observacion', 'practica', 'autoevaluacion', 'cierre'];

// Purposeful DOM double: only the interfaces used by these offline artboards.
// It executes the actual inline scripts; it does not claim layout/browser coverage.
function boot(file) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const nodes = [];
  const document = {
    activeElement: null,
    querySelectorAll(selector) {
      return nodes.filter(node => {
        const attribute = selector.match(/^\[([\w-]+)(?:="([^"]+)")?\]$/);
        if (attribute) return node.hasAttribute(attribute[1]) &&
          (attribute[2] === undefined || node.getAttribute(attribute[1]) === attribute[2]);
        if (selector.startsWith('#')) return node.id === selector.slice(1);
        return node.tagName === selector.toUpperCase();
      });
    },
    querySelector(selector) { return this.querySelectorAll(selector)[0] || null; },
    getElementById(id) { return nodes.find(node => node.id === id) || null; }
  };
  for (const match of html.matchAll(/<([a-z][\w-]*)\b([^>]*)>/gi)) {
    const attributes = {};
    for (const attr of match[2].matchAll(/([\w-]+)(?:="([^"]*)")?/g)) {
      attributes[attr[1]] = attr[2] ?? '';
    }
    const events = {};
    const node = {
      tagName: match[1].toUpperCase(), id: attributes.id || '', attributes,
      textContent: '', hidden: 'hidden' in attributes, disabled: 'disabled' in attributes,
      checked: 'checked' in attributes, value: attributes.value || '',
      dataset: Object.fromEntries(Object.entries(attributes).filter(([key]) => key.startsWith('data-'))
        .map(([key, value]) => [key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase()), value])),
      setAttribute(key, value) { attributes[key] = String(value); },
      getAttribute(key) { return attributes[key] ?? null; },
      hasAttribute(key) { return key in attributes; },
      removeAttribute(key) { delete attributes[key]; },
      addEventListener(type, handler) { (events[type] ||= []).push(handler); },
      dispatch(type) {
        if (type === 'click' && this.disabled) return;
        for (const handler of events[type] || []) handler({ target: this, preventDefault() {} });
      },
      focus() { document.activeElement = this; }
    };
    nodes.push(node);
  }
  const listeners = {};
  const window = {
    location: { hash: '' },
    addEventListener(type, callback) { (listeners[type] ||= []).push(callback); }
  };
  const context = vm.createContext({ document, window, Set, console });
  for (const script of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    vm.runInContext(script[1], context, { filename: file, timeout: 1000 });
  }
  const get = id => {
    const node = document.getElementById(id);
    assert.ok(node, `Missing student-facing element #${id}`);
    return node;
  };
  return {
    html, get, document,
    click(id) { get(id).dispatch('click'); },
    choose(group, value) {
      const choices = document.querySelectorAll(`[name="${group}"]`);
      assert.ok(choices.length > 0);
      for (const choice of choices) choice.checked = choice.value === value;
      const selected = choices.find(choice => choice.checked);
      assert.ok(selected, `Missing choice ${value}`);
      selected.dispatch('change');
    },
    navigate(stage) {
      window.location.hash = '#' + stage;
      for (const callback of listeners.hashchange || []) callback();
    }
  };
}

test('Spanish manifest identifies three independent alternatives', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'design.json'), 'utf8'));
  assert.equal(manifest.feature, 'odd/tasks/brujula-learning-journey.md');
  assert.equal(manifest.title, 'La Brújula del Saber · Circuitos eléctricos');
  assert.ok(manifest.brief.length > 70);
  assert.deepEqual(manifest.artboards.map(board => board.file), files);
  for (const board of manifest.artboards) {
    assert.equal(board.width, 1440);
    assert.equal(board.height, 1000);
    assert.ok(board.tradeoff.length > 70);
  }
});

for (const file of files) {
  test(`${file}: self-contained, accessible structural contract`, () => {
    const { html } = boot(file);
    assert.match(html, /<html lang="es"/);
    assert.match(html, /name="viewport"/);
    assert.match(html, /<main\b/);
    assert.match(html, /href="#contenido"/);
    assert.match(html, /id="contenido"/);
    assert.match(html, /:focus-visible/);
    assert.match(html, /prefers-reduced-motion/);
    assert.match(html, /Prototipo interactivo · sin conexión a plataformas/);
    assert.match(html, /Enlace del docente pendiente/g);
    for (const resource of ['Canva', 'Genially', 'PhET', 'Wayground', 'Google Forms']) {
      assert.ok(html.includes(resource), resource);
    }
    assert.doesNotMatch(html, /https?:|www\.|@import|<iframe|<link\b|<img\b|<script\s+src|\blocalStorage\b|\bsessionStorage\b|\bfetch\s*\(|XMLHttpRequest|transition:\s*all/);
    const colors = Object.fromEntries([...html.matchAll(/--([\w-]+):\s*(#[\da-f]{6})/gi)]
      .map(match => [match[1], match[2]]));
    const luminance = hex => {
      const channels = hex.slice(1).match(/../g).map(pair => {
        const value = parseInt(pair, 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    const backgrounds = [colors.bg || colors.paper, colors.surface || '#ffffff'];
    for (const foreground of [colors.ink, colors.muted]) {
      for (const background of backgrounds) {
        const values = [luminance(foreground), luminance(background)].sort((a, b) => a - b);
        assert.ok((values[1] + 0.05) / (values[0] + 0.05) >= 4.5,
          `Core text contrast ${foreground} on ${background}`);
      }
    }
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(ids.length, new Set(ids).size, 'IDs must be unique');
    for (const anchor of html.matchAll(/href="#([^"]*)"/g)) {
      assert.ok(ids.includes(anchor[1]), `Anchor target ${anchor[1]}`);
    }
    for (const stage of stages) assert.ok(ids.includes(stage));
  });

  test(`${file}: initial demo progress, real route and explicit review`, () => {
    const app = boot(file);
    assert.equal(app.get('progreso-texto').textContent, '0 de 5 etapas revisadas · demo local');
    assert.equal(app.get('progreso').value, 0);
    assert.equal(app.get('ubicacion').textContent, 'Etapa 1 de 5 · Comprender');
    assert.equal(app.get('concepto').hidden, false);
    assert.equal(app.get('observacion').hidden, file !== '02-cuaderno-exploracion.html');
    app.navigate('practica');
    assert.equal(app.get('ubicacion').textContent, 'Etapa 3 de 5 · Practicar');
    assert.equal(app.get('practica').hidden, false);
    assert.equal(app.get('nav-practica').getAttribute('aria-current'), 'step');
    assert.equal(app.document.activeElement.id, 'titulo-practica');
    app.navigate('contenido');
    assert.equal(app.document.activeElement.id, 'contenido', 'Skip link reaches the main landmark');
    assert.equal(app.get('ubicacion').textContent, 'Etapa 3 de 5 · Practicar', 'Skip does not reset the route');
    app.click('revisar-practica');
    assert.equal(app.get('progreso-texto').textContent, '1 de 5 etapas revisadas · demo local');
    assert.equal(app.get('revisar-practica').textContent, 'Revisado en esta demo');
    app.click('revisar-practica');
    assert.equal(app.get('progreso').value, 1, 'Review is idempotent');
    app.navigate('cierre');
    assert.equal(app.get('cierre').hidden, false, 'No external-completion lock');
    app.navigate('inexistente');
    assert.equal(app.get('ubicacion').textContent, 'Etapa 1 de 5 · Comprender');
    for (const stage of stages) {
      app.navigate(stage);
      assert.equal(app.get(stage).hidden, false);
      assert.equal(app.get('nav-' + stage).getAttribute('aria-current'), 'step');
      app.click('revisar-' + stage);
    }
    assert.equal(app.get('progreso-texto').textContent, '5 de 5 etapas revisadas · demo local');
    assert.equal(boot(file).get('progreso').value, 0, 'Reload starts from zero');
  });

  test(`${file}: correct response explains and prevents duplicate submission`, () => {
    const app = boot(file);
    app.click('comprobar');
    assert.equal(app.get('retroalimentacion').textContent, 'Elige una respuesta antes de comprobar.');
    assert.equal(app.document.activeElement.id, 'respuesta-cerrado');
    app.choose('respuesta', 'cerrado');
    app.click('comprobar');
    assert.equal(app.get('retroalimentacion').textContent,
      '¡Bien razonado! Con el interruptor cerrado hay un camino continuo: circula corriente y la bombilla enciende. Sigue a la autoevaluación y explica esta relación con tus palabras.');
    assert.equal(app.get('comprobar').disabled, true);
    const feedback = app.get('retroalimentacion').textContent;
    app.click('comprobar');
    assert.equal(app.get('retroalimentacion').textContent, feedback);
    assert.equal(app.get('retroalimentacion').getAttribute('aria-live'), 'polite');
    assert.equal(app.get('respuesta-abierto').disabled, true);
    app.navigate('cierre');
    app.navigate('practica');
    assert.equal(app.get('retroalimentacion').textContent, feedback, 'Explanation remains available on return');
  });

  test(`${file}: first mistake hints, retry requires a fresh choice, second explains`, () => {
    const app = boot(file);
    app.choose('respuesta', 'abierto');
    app.click('comprobar');
    assert.equal(app.get('retroalimentacion').textContent,
      'Todavía no. Pista: sigue el cable desde un polo de la pila. ¿La separación del interruptor permite volver al otro polo? Vuelve a intentarlo.');
    assert.equal(app.get('reintentar').hidden, false);
    assert.equal(app.get('comprobar').disabled, true);
    app.click('comprobar');
    assert.ok(app.get('retroalimentacion').textContent.startsWith('Todavía no.'));
    app.click('reintentar');
    assert.equal(app.get('retroalimentacion').textContent, 'Elige de nuevo; puedes revisar el circuito antes de responder.');
    assert.equal(app.get('comprobar').disabled, true);
    assert.equal(app.get('respuesta-abierto').checked, false);
    app.choose('respuesta', 'sin-pila');
    assert.equal(app.get('comprobar').disabled, false);
    app.click('comprobar');
    assert.equal(app.get('retroalimentacion').textContent,
      'Vamos paso a paso: la pila aporta energía, pero solo un camino cerrado permite la corriente. Al abrir el interruptor, la bombilla se apaga. Revisa la observación y después continúa a la autoevaluación; no hay calificación en esta demo.');
    assert.equal(app.get('reintentar').hidden, true);
    assert.equal(app.get('comprobar').disabled, true);
    app.navigate('autoevaluacion');
    assert.equal(app.get('autoevaluacion').hidden, false);
  });

  test(`${file}: a correct retry still encourages and explains`, () => {
    const app = boot(file);
    app.choose('respuesta', 'sin-pila');
    app.click('comprobar');
    app.click('reintentar');
    app.choose('respuesta', 'cerrado');
    app.click('comprobar');
    assert.ok(app.get('retroalimentacion').textContent.startsWith('¡Bien razonado!'));
    assert.equal(app.get('reintentar').hidden, true);
  });

  test(`${file}: switch has observable electrical and accessible states`, () => {
    const app = boot(file);
    assert.equal(app.get('estado-circuito').textContent, 'Circuito abierto · bombilla apagada · corriente interrumpida');
    app.click('interruptor');
    assert.equal(app.get('estado-circuito').textContent, 'Circuito cerrado · bombilla encendida · corriente en el lazo');
    assert.equal(app.get('interruptor').getAttribute('aria-pressed'), 'true');
    assert.equal(app.get('interruptor').textContent, 'Abrir interruptor');
    assert.equal(app.get('circuito').getAttribute('data-closed'), 'true');
    assert.equal(app.get('palanca').getAttribute('y2'), '105');
    app.click('interruptor');
    assert.equal(app.get('estado-circuito').textContent, 'Circuito abierto · bombilla apagada · corriente interrumpida');
    assert.equal(app.get('palanca').getAttribute('y2'), '69');
    assert.equal(app.get('interruptor').getAttribute('aria-pressed'), 'false');
    assert.equal(app.get('interruptor').textContent, 'Cerrar interruptor');
    assert.equal(app.get('circuito').getAttribute('data-closed'), 'false');
  });

  test(`${file}: self-assessment validates empty and guides each confidence level`, () => {
    const app = boot(file);
    app.click('orientarme');
    assert.equal(app.get('orientacion').textContent, 'Selecciona cómo te sientes para recibir una orientación.');
    assert.equal(app.document.activeElement.id, 'confianza-apoyo');
    const expected = {
      apoyo: 'Puedes avanzar a tu ritmo. Vuelve a Comprender y recorre el cable con el dedo; después abre y cierra el interruptor en el esquema local.',
      practicando: 'Vas construyendo la idea. Repite la observación y explica por qué una interrupción apaga la bombilla antes del cierre.',
      listo: 'Buen punto de partida. Antes del formulario final, explica sin mirar cómo cambian la corriente y la bombilla al abrir el interruptor.'
    };
    for (const [value, message] of Object.entries(expected)) {
      app.choose('confianza', value);
      app.click('orientarme');
      assert.equal(app.get('orientacion').textContent, message);
    }
    assert.equal(app.get('orientacion').getAttribute('aria-live'), 'polite');
    assert.equal(app.get('progreso').value, 0, 'Confidence is not an invented grade');
  });
}
