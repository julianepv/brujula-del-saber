export function CircuitIllustration({ closed, onToggle }: {
  closed: boolean
  onToggle: () => void
}) {
  return <figure className="figure">
    <svg id="circuito" data-closed={closed} viewBox="0 0 600 300" role="img"
      aria-labelledby="diagrama-titulo diagrama-desc">
      <title id="diagrama-titulo">Pila, interruptor y bombilla conectados en un lazo</title>
      <desc id="diagrama-desc">
        {closed ? 'Interruptor cerrado: camino continuo y bombilla encendida.'
          : 'Interruptor abierto: camino interrumpido y bombilla apagada.'}
      </desc>
      <path className="wire" d="M80 155V105H240 M320 105H500V145 M500 205V245H80V205" />
      <path className="wire" d="M56 165H104 M65 190H95 M80 155V165 M80 190V205" />
      <text x="25" y="152">+</text><text x="28" y="211">−</text>
      <circle cx="240" cy="105" r="6" fill="currentColor" />
      <circle cx="320" cy="105" r="6" fill="currentColor" />
      <line id="palanca" className="wire" x1="240" y1="105" x2="320" y2={closed ? 105 : 69} />
      <circle className="bulb" cx="500" cy="175" r="30" />
      <path className="wire" d="m480 155 40 40 m0-40-40 40" />
      <g className="rays" stroke="#95600b" strokeWidth="3">
        <path d="M500 128V116 M500 234V222 M453 175H441 M559 175H547 M465 140 456 131 M535 210 544 219" />
      </g>
      <text x="53" y="274">Pila</text><text x="220" y="46">Interruptor</text>
      <text x="455" y="274">Bombilla</text><text x="230" y="212">Un solo lazo</text>
    </svg>
    <div className="circuit-control">
      <button id="interruptor" type="button" aria-pressed={closed} onClick={onToggle}>
        {closed ? 'Abrir interruptor' : 'Cerrar interruptor'}
      </button>
      <span className="small">Prueba el cambio</span>
    </div>
    <p id="estado-circuito" aria-live="polite">
      {closed ? 'Circuito cerrado · bombilla encendida · corriente en el lazo'
        : 'Circuito abierto · bombilla apagada · corriente interrumpida'}
    </p>
    <figcaption>Modelo local simplificado: pila → interruptor → bombilla → pila. No es el simulador PhET ni una medición real.</figcaption>
  </figure>
}
