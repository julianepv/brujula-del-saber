import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, ChevronRight, Menu, X } from 'lucide-react'
import { LearnPage } from './topics/LearnPage'
import { ActivityPage } from './activities/ActivityPage'
import { HomePage } from './HomePage'
import { learningStops } from './navigation'
import './portal.css'

const navigation = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'aprende', label: 'Aprende' },
  { id: 'laboratorio', label: 'Laboratorio' },
  { id: 'practica', label: 'Práctica' },
  { id: 'evaluacion', label: 'Evaluación' },
] as const

type Section = typeof navigation[number]['id']
const legacyRoutes: Record<string, string> = {
  concepto: 'aprende/abierto-cerrado', observacion: 'laboratorio',
  autoevaluacion: 'evaluacion', cierre: 'evaluacion',
  comprender: 'aprende/abierto-cerrado', observar: 'laboratorio',
  practicar: 'practica', autoevaluarte: 'evaluacion', cerrar: 'evaluacion',
}

function readRoute(hash: string) {
  const path = hash.replace(/^#\/?/, '') || 'inicio'
  const [section, topicId] = (legacyRoutes[path] || path).split('/')
  return { section, topicId }
}

export function PortalApp() {
  const [hash, setHash] = useState(() => typeof window === 'undefined' ? '' : window.location.hash)
  const [menuOpen, setMenuOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const hasNavigated = useRef(false)
  const { section, topicId } = readRoute(hash)

  useEffect(() => {
    const navigate = () => {
      hasNavigated.current = true
      setHash(window.location.hash)
      setMenuOpen(false)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    if (!hasNavigated.current) return
    const heading = mainRef.current?.querySelector('h1')
    heading?.setAttribute('tabindex', '-1')
    heading?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash])

  function renderPage() {
    switch (section) {
      case 'inicio': return <HomePage />
      case 'aprende': return <LearnPage key={topicId || 'index'} topicId={topicId} />
      case 'laboratorio':
      case 'practica':
      case 'evaluacion': return <ActivityPage key={section} section={section} />
      default: return <div className="portal-container not-found"><h1>Busquemos otra dirección.</h1><p>Esta página no está en nuestra ruta. Puedes volver al inicio o explorar los temas de electricidad.</p><a className="portal-button" href="#inicio">Volver al inicio <ArrowRight size={18} /></a></div>
    }
  }

  return (
    <div className="portal-app">
      <a className="portal-skip" href="#contenido" onClick={event => { event.preventDefault(); mainRef.current?.focus() }}>Saltar al contenido</a>
      <header className="portal-header">
        <div className="portal-header-inner portal-container">
          <a href="#inicio" className="portal-brand" aria-label="La Brújula del Saber · Inicio">
            <img src="/images/compass-logo.webp" alt="" width="52" height="52" />
            <span>La Brújula<span>del Saber</span></span>
          </a>
          <button ref={menuButtonRef} className="portal-menu-button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="portal-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <nav id="portal-navigation" aria-label="Navegación principal" className={menuOpen ? 'portal-nav is-open' : 'portal-nav'} onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); menuButtonRef.current?.focus() } }}>
            {navigation.map(item => <a key={item.id} href={`#${item.id}`} aria-current={section === item.id ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          </nav>
          <div className="portal-grade"><BookOpen size={18} aria-hidden="true" /><span>Física · 12.º</span></div>
        </div>
      </header>
      <main id="contenido" ref={mainRef} tabIndex={-1}>{renderPage()}</main>
      <footer className="portal-footer">
        <div className="portal-container footer-top">
          <div><a className="portal-brand footer-brand" href="#inicio"><img src="/images/compass-logo.webp" alt="" width="48" height="48" /><span>La Brújula<span>del Saber</span></span></a><p>La curiosidad marca el rumbo.<br />El conocimiento abre el camino.</p></div>
          <div className="footer-links"><h2>Sigue explorando</h2>{learningStops.map(stop => <a key={stop.id} href={`#${stop.id}`}>{stop.title}<ChevronRight size={15} /></a>)}</div>
          <div className="footer-note"><h2>Aprender es conectar.</h2><p>Un espacio educativo para comprender la electricidad, experimentar y construir tus propias explicaciones.</p><span>Educación media · Duodécimo grado</span></div>
        </div>
        <div className="portal-container footer-bottom"><span>La Brújula del Saber · Portal educativo</span><span>Explora con curiosidad. Experimenta con cuidado.</span></div>
      </footer>
    </div>
  )
}

export type { Section }
