import { courseSections, type CourseSection } from './navigation'

export function SectionPage({ section }: { section: CourseSection }) {
  const page = courseSections.find((item) => item.id === section)!

  return (
    <div className="portal-container section-page">
      <header className="section-heading">
        <p className="section-kicker">Mecánica clásica <span>/</span> {page.number}</p>
        <h1>{page.title}</h1>
      </header>
      <section className="empty-state" aria-label={`${page.title}: contenido pendiente`}>
        <span className="empty-state-rule" aria-hidden="true" />
        <p>Sin contenido publicado</p>
      </section>
    </div>
  )
}
