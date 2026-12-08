import { ArrowUpRight } from 'lucide-react'
import { courseSections } from './navigation'

export function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="portal-container home-hero-inner">
          <div className="home-hero-copy">
            <p className="hero-eyebrow">Cuaderno de campo <span aria-hidden="true">/</span> Física</p>
            <h1 id="home-title">Mecánica Clásica</h1>
            <p className="hero-description">¿Qué hace que algo se mueva, se detenga o mantenga el equilibrio? La física empieza por mirar de nuevo.</p>
            <a href="#aprende" className="hero-link">Ir a Aprende <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <figure className="hero-figure">
            <img src="/images/fisica-encabezado.webp" alt="Una esfera en un plano inclinado de madera, junto a una balanza y varios resortes" width="2560" height="1463" fetchPriority="high" />
            <figcaption><span>FIG. 01</span> Mesa de mecánica</figcaption>
          </figure>
        </div>
      </section>
      <nav className="home-sections portal-container" aria-labelledby="sections-title">
        <header className="sections-intro">
          <p className="section-kicker">Ruta de aprendizaje</p>
          <h2 id="sections-title">Mapa de exploración</h2>
          <p>Cuatro espacios, de la primera pregunta a la evaluación. El material se irá publicando en cada sección.</p>
        </header>
        <ol className="section-cards" role="list">
          {courseSections.map(({ id, title, description, number, icon: Icon }) => (
            <li key={id}>
              <a className="section-card" href={`#${id}`}>
                <Icon className="card-icon" size={24} strokeWidth={1.6} aria-hidden="true" />
                <span className="card-number" aria-hidden="true">{number}</span>
                <span className="card-copy"><strong>{title}</strong><span>{description}</span></span>
                <ArrowUpRight className="card-arrow" size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
