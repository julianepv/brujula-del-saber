import { useEffect, useRef } from 'react';

const flowFrames = [
  { transform: 'translate(70px, 130px)', offset: 0 },
  { transform: 'translate(70px, 58px)', offset: 72 / 1028 },
  { transform: 'translate(440px, 58px)', offset: 442 / 1028 },
  { transform: 'translate(440px, 202px)', offset: 586 / 1028 },
  { transform: 'translate(70px, 202px)', offset: 956 / 1028 },
  { transform: 'translate(70px, 130px)', offset: 1 },
];
export function TechnicalModel({ closed, animate }: { closed: boolean; animate: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const sync = useRef<() => void>(() => {});
  const enabled = useRef(animate);
  useEffect(() => {
    const model = ref.current!;
    let inView = false;
    const animations = [...model.querySelectorAll('.current-particle')].map((dot, index) => {
      const animation = dot.animate(flowFrames, { duration: 7200, iterations: Infinity, easing: 'linear', delay: -index * 720 });
      animation.pause();
      return animation;
    });
    sync.current = () => animations.forEach(animation => {
      if (enabled.current && inView) animation.play(); else animation.pause();
    });
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync.current(); });
    observer.observe(model);
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); sync.current = () => {}; };
  }, []);
  useEffect(() => { enabled.current = animate; sync.current(); }, [animate]);
  return <div className="current-model" ref={ref}>
    <h3>El mismo circuito, en un esquema</h3>
    <svg viewBox="0 0 560 260" role="img" aria-label={`Modelo de corriente continua: circuito ${closed ? 'cerrado, lámpara encendida' : 'abierto, lámpara apagada'}. Corriente convencional del positivo al negativo por el circuito exterior.`}>
      <g className="current-wire" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M70 118 V58 H210 M260 58 H440 V202 H70 V142" />
        <path d="M49 118 H91 M58 142 H82" /><path className="current-blade" d="M210 58 H260" />
        <circle cx="210" cy="58" r="4" /><circle cx="260" cy="58" r="4" />
        <circle className="current-lamp-body" cx="440" cy="130" r="28" />
      </g>
      <circle className="current-lamp-light" cx="440" cy="130" r="27" />
      <path className="current-filament" d="M420 110 L460 150 M460 110 L420 150" fill="none" strokeWidth="2" />
      <g className="current-flow" aria-hidden="true">
        <path d="M325 52 L335 58 L325 64 M446 84 L440 94 L434 84 M294 196 L284 202 L294 208 M64 178 L70 168 L76 178" fill="none" strokeWidth="2.5" />
        {Array.from({ length: 10 }, (_, i) => <circle key={i} className="current-particle" r="3.5" />)}
      </g>
      <g className="current-labels">
        <text x="27" y="119">+</text><text x="27" y="149">−</text><text x="105" y="139">Pila</text>
        <text x="210" y="30">Interruptor</text><text x="475" y="137">Lámpara</text>
        <text x="156" y="241">Retorno al polo negativo</text>
      </g>
    </svg>
  </div>;
}
