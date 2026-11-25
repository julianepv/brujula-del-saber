import { lazy, Suspense, useCallback, useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, Power } from 'lucide-react';
import { TechnicalModel } from './current3d/TechnicalModel';
import './current-experience.css';

const CurrentScene = lazy(() => import('./current3d/CurrentScene'));
function ReferencePhoto() {
  return <figure className="current-reference">
    <img src="/images/circuit-hero.webp" width="1586" height="992" loading="lazy" decoding="async"
      alt="Fotografía de referencia: pila, cables de cobre, interruptor y lámpara iluminada." />
    <figcaption>Fotografía de referencia. Su lámpara no responde al interruptor del modelo.</figcaption>
  </figure>;
}
export function CurrentExperience({ showLessonLink = false }: { showLessonLink?: boolean }) {
  const [closed, setClosed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [instant, setInstant] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => typeof document === 'undefined' || !document.hidden);
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [failed, setFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const ready = useCallback(() => setSceneReady(true), []);
  const fail = useCallback(() => setFailed(true), []);
  const stage = useRef<HTMLDivElement>(null);
  const statusId = useId();
  useEffect(() => {
    const node = stage.current!;
    const load = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); load.disconnect(); }
    }, { rootMargin: '240px' });
    const view = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    load.observe(node); view.observe(node);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion = () => setReduced(preference.matches);
    const visibility = () => setTabVisible(!document.hidden);
    preference.addEventListener('change', motion);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      load.disconnect(); view.disconnect();
      preference.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  const animate = closed && showCurrent && !paused && !reduced && !instant && tabVisible;
  return <section className="current-experience" aria-label="La corriente: observa y experimenta"
    data-closed={closed} data-instant={instant || reduced} data-current={showCurrent}>
    <div className="current-introduction">
      <div><h2>La corriente</h2><p>La luz necesita un camino completo.</p></div>
      <span>Cierra el interruptor y observa cómo responde la lámpara.</span>
    </div>
    <div className="current-stage" ref={stage} aria-busy={near && !sceneReady && !failed}>
      {failed ? <div className="current-fallback"><p>Vista 3D no disponible. Puedes experimentar con el esquema y los mismos controles.</p><ReferencePhoto /></div>
        : near ? <Suspense fallback={<p className="current-loading" role="note" aria-live="polite">Preparando el aparato 3D… Los controles ya están disponibles.</p>}>
          <CurrentScene closed={closed} showCurrent={showCurrent} running={animate && visible}
            immediate={instant || reduced || paused || !tabVisible} active={visible && tabVisible} onFailure={fail} onReady={ready} />
          {!sceneReady && <p className="current-loading current-loading-overlay" role="note" aria-live="polite">Preparando la escena 3D…</p>}
        </Suspense> : <p className="current-loading">El aparato 3D se carga al acercarte. Los controles ya están disponibles.</p>}
    </div>
    <div className="current-workbench">
      <div className="current-controls">
        <p id={statusId} className="current-status" role="status" aria-atomic="true">
          <strong>{closed ? 'Circuito cerrado.' : 'Circuito abierto.'}</strong>
          {closed ? ' La corriente circula y la lámpara está encendida.' : ' No circula corriente y la lámpara está apagada.'}
          {paused && ' Movimiento pausado; el interruptor no cambia.'}
          {(reduced || instant) && showCurrent && ' Dirección indicada sin animación.'}
        </p>
        <div className="current-actions">
          <button type="button" className="current-switch" aria-pressed={closed} aria-controls={statusId}
            onClick={event => { setInstant(event.detail === 0); setClosed(value => !value); }}>
            <Power size={19} aria-hidden="true" />{closed ? 'Abrir interruptor' : 'Cerrar interruptor'}
          </button>
          <button type="button" aria-pressed={showCurrent} onClick={event => { setInstant(event.detail === 0); setShowCurrent(value => !value); }}>
            {showCurrent ? 'Ocultar corriente' : 'Mostrar corriente'}
          </button>
          <button type="button" aria-pressed={paused} onClick={event => { setInstant(event.detail === 0); setPaused(value => !value); }}>
            {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
            {paused ? 'Reanudar movimiento' : 'Pausar movimiento'}
          </button>
        </div>
      </div>
      <div className="current-reading">
        <p className="current-model-note">Al mostrar la corriente, las flechas indican su sentido convencional: del + al − por el circuito exterior. <strong>Modelo, no velocidad real.</strong></p>
        <p className="current-explanation">Los electrones se desplazan en sentido contrario en los cables metálicos. La lámpara transforma energía: no consume electrones.</p>
        {showLessonLink && <a href="#aprende/corriente" aria-label="Explorar La corriente">Explorar La corriente <ArrowRight size={18} aria-hidden="true" /></a>}
      </div>
    </div>
    <div className="current-support">
      <details open={failed || undefined}><summary>Ver esquema técnico</summary>
        <TechnicalModel closed={closed} animate={animate} />
      </details>
      {!failed && <details><summary>Ver fotografía de referencia</summary><ReferencePhoto /></details>}
    </div>
  </section>;
}
