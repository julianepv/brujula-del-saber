import { ArrowDown, ArrowRight, BookOpen, Check, CircuitBoard, FlaskConical, MoveUpRight, Zap } from 'lucide-react'
import { learningStops } from './navigation'

function CircuitPlate() {
  return <svg viewBox="0 0 520 260" role="img" aria-labelledby="circuit-plate-title" className="circuit-plate">
    <title id="circuit-plate-title">Diagrama de un circuito abierto: batería, interruptor y bombilla</title>
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M76 108V55H235M300 55H438V110M438 166V208H76V142" />
      <path d="M58 108H94M66 123H86M58 139H94M235 55L288 26" />
      <circle cx="235" cy="55" r="4" /><circle cx="300" cy="55" r="4" />
      <circle cx="438" cy="138" r="28" /><path d="M419 119L457 157M419 157L457 119" />
    </g>
    <g fill="currentColor" fontSize="15" fontFamily="inherit"><text x="42" y="177">Batería</text><text x="218" y="94">Interruptor</text><text x="380" y="253">Bombilla</text><text x="100" y="110">+</text><text x="100" y="145">−</text></g>
    <path d="M160 208H205" stroke="#b3752e" strokeWidth="3" /><path d="M198 202L205 208L198 214" fill="none" stroke="#b3752e" strokeWidth="3" />
  </svg>
}

export function HomePage() {
  return <>
    <section className="home-hero" aria-labelledby="home-title">
      <img src="/images/circuit-hero.webp" alt="Circuito eléctrico de estilo vintage con una batería, cables de cobre, un interruptor y una lámpara encendida" width="1586" height="992" fetchPriority="high" />
      <div className="home-hero-shade" />
      <div className="portal-container home-hero-inner">
        <div className="home-hero-copy">
          <h1 id="home-title">Enciende tu<br /><span>curiosidad.</span></h1>
          <p>Comprende la electricidad, experimenta con circuitos y conecta lo que aprendes con el mundo real.</p>
          <a href="#aprende" className="portal-button hero-primary">Comienza a explorar <ArrowRight size={19} /></a>
          <a className="hero-secondary" href="#laboratorio"><FlaskConical size={18} /> Ir al laboratorio</a>
          <div className="hero-context"><span className="context-rule" />Física para duodécimo grado</div>
        </div>
        <div className="hero-caption"><span>Una conexión.<br />Un mundo de posibilidades.</span><ArrowDown size={20} aria-hidden="true" /></div>
      </div>
    </section>

    <section className="home-route" aria-label="Tu ruta de aprendizaje">
      <div className="portal-container route-strip">
        {learningStops.map(({ id, title, description, icon: Icon }) => <a key={id} href={`#${id}`} className="route-stop">
          <Icon size={25} strokeWidth={1.65} aria-hidden="true" />
          <span><strong>{title}</strong><span>{description}</span></span>
          <MoveUpRight size={16} className="route-arrow" aria-hidden="true" />
        </a>)}
      </div>
    </section>

    <section className="portal-container home-purpose">
      <div className="purpose-copy">
        <h2>El conocimiento cobra vida<br /> <span>cuando experimentas.</span></h2>
        <p>Bienvenido a La Brújula del Saber. Aquí, una fórmula no es el final de la explicación: es el comienzo de un descubrimiento.</p>
        <p>Este portal te acompaña a comprender los circuitos eléctricos con recursos visuales, simulaciones y práctica guiada. Avanza a tu ritmo, haz preguntas y encuentra el porqué de cada conexión.</p>
        <div className="purpose-points"><span><Check size={17} /> Comprende los conceptos</span><span><Check size={17} /> Aprende haciendo</span><span><Check size={17} /> Recibe orientación</span></div>
      </div>
      <a className="discovery-plate" href="#aprende/abierto-cerrado">
        <div className="plate-heading"><CircuitBoard size={23} strokeWidth={1.5} /><h3>¿Qué necesita una bombilla para encender?</h3><MoveUpRight size={20} /></div>
        <CircuitPlate />
        <div className="plate-footer"><span>Explora los circuitos abiertos y cerrados</span><ArrowRight size={20} /></div>
      </a>
    </section>

    <section className="home-concepts">
      <div className="portal-container concepts-inner">
        <div><h2>De la primera chispa<br />a entender el circuito.</h2><p>Seis temas para construir una base sólida. Empieza por lo esencial y descubre cómo se relaciona todo.</p><a className="portal-text-link" href="#aprende">Explorar todos los temas <ArrowRight size={18} /></a></div>
        <div className="concept-index">
          <a href="#aprende/corriente"><Zap size={21} /><span>La corriente<strong>El movimiento que lo hace posible</strong></span><ArrowRight size={19} /></a>
          <a href="#aprende/vir"><CircuitBoard size={21} /><span>Voltaje, corriente y resistencia<strong>Tres magnitudes. Una relación esencial.</strong></span><ArrowRight size={19} /></a>
          <a href="#aprende/series-paralelos"><BookOpen size={21} /><span>Series y Paralelos<strong>Distintos caminos para la corriente</strong></span><ArrowRight size={19} /></a>
        </div>
      </div>
    </section>

    <section className="portal-container home-lab-invite">
      <div className="lab-invite-icon"><FlaskConical size={42} strokeWidth={1.3} /><div className="orbit-dot" /></div>
      <div><h2>Las mejores preguntas se ponen a prueba.</h2><p>Construye un circuito, cambia sus componentes y observa qué sucede en el laboratorio virtual de PhET.</p></div>
      <a href="#laboratorio" className="portal-button-secondary">Entrar al laboratorio <ArrowRight size={18} /></a>
    </section>
  </>
}
