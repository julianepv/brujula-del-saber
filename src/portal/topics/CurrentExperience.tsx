import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, Power } from 'lucide-react';
import './current-experience.css';

// Constant-speed conventional current: + through the external circuit to −,
// then through the source back to +. These markers are not individual electrons.
const flowFrames = [
  { transform: 'translate(70px, 130px)', offset: 0 },
  { transform: 'translate(70px, 58px)', offset: 72 / 1028 },
  { transform: 'translate(440px, 58px)', offset: 442 / 1028 },
  { transform: 'translate(440px, 202px)', offset: 586 / 1028 },
  { transform: 'translate(70px, 202px)', offset: 956 / 1028 },
  { transform: 'translate(70px, 130px)', offset: 1 },
];

export function CurrentExperience({ showLessonLink = false }: { showLessonLink?: boolean }) {
  const [closed, setClosed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [instant, setInstant] = useState(false);
  const statusId = useId();
  const modelRef = useRef<HTMLDivElement>(null);
  const gate = useRef({ closed: false, paused: false });
  const syncMotion = useRef<() => void>(() => {});

  useEffect(() => {
    const model = modelRef.current;
    if (!model) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const animations = [...model.querySelectorAll('.current-particle')].map((dot, index) => {
      const animation = dot.animate(flowFrames, {
        duration: 7200, iterations: Infinity, easing: 'linear', delay: -index * 720,
      });
      animation.pause();
      return animation;
    });
    const sync = () => {
      const running = gate.current.closed && !gate.current.paused && inView
        && !document.hidden && !preference.matches;
      animations.forEach(animation => { if (running) animation.play(); else animation.pause(); });
    };
    syncMotion.current = sync;
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(model);
    document.addEventListener('visibilitychange', sync);
    preference.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      preference.removeEventListener('change', sync);
      animations.forEach(animation => animation.cancel());
      syncMotion.current = () => {};
    };
  }, []);

  useEffect(() => {
    gate.current = { closed, paused };
    syncMotion.current();
  }, [closed, paused]);

  return (
    <section className="current-experience" aria-label="La corriente: observa y experimenta" data-closed={closed} data-instant={instant}>
      <div className="current-scene">
        <img src="/images/circuit-hero.webp" width="1586" height="992" decoding="async"
          alt="Fotografía de referencia: pila, cables de cobre, interruptor y lámpara iluminada." />
        <div className="current-introduction">
          <h2>La corriente</h2>
          <p>La luz necesita un camino completo.</p>
          <span>Cierra el interruptor del modelo y sigue el recorrido de la corriente.</span>
        </div>
        <p className="current-photo-note">Fotografía de referencia. Su lámpara no responde al interruptor del modelo.</p>
      </div>
      <div className="current-workbench">
        <div className="current-model" ref={modelRef}>
          <h3>Un circuito que puedes observar</h3>
          <svg viewBox="0 0 560 260" role="img" aria-label={`Modelo de corriente continua: circuito ${closed ? 'cerrado, lámpara encendida' : 'abierto, lámpara apagada'}. Corriente convencional del positivo al negativo por el circuito exterior.`}>
            <g className="current-wire" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M70 118 V58 H210 M260 58 H440 V202 H70 V142" />
              <path d="M49 118 H91 M58 142 H82" />
              <path className="current-blade" d="M210 58 H260" />
              <circle cx="210" cy="58" r="4" /><circle cx="260" cy="58" r="4" />
              <circle className="current-lamp-body" cx="440" cy="130" r="28" />
            </g>
            <circle className="current-lamp-light" cx="440" cy="130" r="27" />
            <path className="current-filament" d="M420 110 L460 150 M460 110 L420 150" fill="none" strokeWidth="2" />
            <g className="current-flow" aria-hidden="true">
              <path d="M325 52 L335 58 L325 64 M446 84 L440 94 L434 84 M294 196 L284 202 L294 208 M64 178 L70 168 L76 178" fill="none" strokeWidth="2.5" />
              {Array.from({ length: 10 }, (_, index) => <circle key={index} className="current-particle" r="3.5" />)}
            </g>
            <g className="current-labels">
              <text x="27" y="119">+</text><text x="27" y="149">−</text>
              <text x="105" y="139">Pila</text>
              <text x="210" y="30">Interruptor</text>
              <text x="475" y="137">Lámpara</text>
              <text x="156" y="241">Retorno al polo negativo</text>
            </g>
          </svg>
          <p className="current-model-note">Las flechas indican corriente convencional: del + al − por el circuito exterior. <strong>Modelo, no velocidad real.</strong></p>
        </div>
        <div className="current-controls">
          <p id={statusId} className="current-status" role="status" aria-atomic="true">
            <strong>{closed ? 'Circuito cerrado.' : 'Circuito abierto.'}</strong>
            {closed ? ' La corriente circula y la lámpara está encendida.' : ' No circula corriente y la lámpara está apagada.'}
            {paused && ' Movimiento pausado; el interruptor no cambia.'}
            <span className="current-reduced-note"> Dirección indicada sin animación.</span>
          </p>
          <div className="current-actions">
            <button type="button" className="current-switch" aria-pressed={closed} aria-controls={statusId}
              onClick={event => { setInstant(event.detail === 0); setClosed(value => !value); }}>
              <Power size={19} aria-hidden="true" />{closed ? 'Abrir interruptor' : 'Cerrar interruptor'}
            </button>
            <button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
              {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
              {paused ? 'Reanudar movimiento' : 'Pausar movimiento'}
            </button>
          </div>
          <p className="current-explanation">Los electrones se desplazan en sentido contrario en los cables metálicos. La lámpara transforma energía: no consume electrones.</p>
          {showLessonLink && <a href="#aprende/corriente" aria-label="Explorar La corriente">Explorar La corriente <ArrowRight size={18} aria-hidden="true" /></a>}
        </div>
      </div>
    </section>
  );
}
