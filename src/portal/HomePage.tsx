import { ArrowUpRight } from 'lucide-react'
import { courseSections } from './navigation'

export function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="portal-container home-hero-inner">
          <div className="home-hero-copy">
            <p className="hero-eyebrow">Física · Cuaderno de campo 01</p>
            <h1 id="home-title">Mecánica Clásica</h1>
            <p>Observar el movimiento. Comprender las fuerzas. Descubrir las leyes que conectan el mundo físico.</p>
            <a href="#aprende" className="hero-link">Comienza a explorar <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <figure className="hero-figure">
            <img src="/images/fisica-encabezado.webp" alt="Una esfera rueda por un plano inclinado de madera, junto a una balanza y varios resortes" width="2560" height="1463" fetchPriority="high" />
            <figcaption>Movimiento, equilibrio y elasticidad <span>—</span> fenómenos para observar</figcaption>
          </figure>
          <span className="hero-index" aria-hidden="true">01 <i /> 05</span>
        </div>
      </section>
      <section className="home-sections" aria-labelledby="sections-title">
        <div className="portal-container">
          <header className="sections-intro">
            <p className="section-kicker">El recorrido <span>/</span> 01—04</p>
            <h2 id="sections-title">Un espacio listo<br />para descubrir.</h2>
            <p>Explora cada etapa cuando el contenido esté disponible.</p>
          </header>
          <div className="section-cards">
            {courseSections.map(({ id, title, description, number, icon: Icon }) => (
              <a className="section-card" href={`#${id}`} key={id}>
                <span className="card-number">{number}</span>
                <span className="card-icon"><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span>
                <span className="card-copy"><strong>{title}</strong><span>{description}</span></span>
                <ArrowUpRight className="card-arrow" size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
