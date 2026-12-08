import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { HomePage } from './HomePage'
import { SectionPage } from './SectionPage'
import { navigation } from './navigation'
import './portal.css'

type Section = typeof navigation[number]['id']
const sectionIds = new Set<string>(navigation.map(({ id }) => id))
const legacyRoutes: Record<string, Section> = {
  concepto: 'aprende', comprender: 'aprende', observacion: 'laboratorio', observar: 'laboratorio',
  autoevaluacion: 'evaluacion', autoevaluarte: 'evaluacion', cierre: 'evaluacion', cerrar: 'evaluacion',
  practicar: 'practica',
}

function readRoute(hash: string): { section: Section } {
  const path = hash.replace(/^#\/?/, '') || 'inicio'
  const [requested] = path.split('/')
  const section = legacyRoutes[requested] || (sectionIds.has(requested) ? requested as Section : 'inicio')
  return { section }
}

export function PortalApp() {
  const [hash, setHash] = useState(() => typeof window === 'undefined' ? '' : window.location.hash)
  const [menuOpen, setMenuOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const hasNavigated = useRef(false)
  const { section } = readRoute(hash)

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
      case 'aprende':
      case 'laboratorio':
      case 'practica':
      case 'evaluacion': return <SectionPage key={section} section={section} />
      default: return <HomePage />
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
            {navigation.map(item => <a key={item.id} href={`#${item.id}`} aria-current={section === item.id ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{item.title}</a>)}
          </nav>
          <div className="portal-grade">Física · 12.º</div>
        </div>
      </header>
      <main id="contenido" ref={mainRef} tabIndex={-1}>{renderPage()}</main>
      <footer className="portal-footer">
        <div className="portal-container footer-bottom"><span>La Brújula del Saber · Mecánica Clásica</span><span>Física · Duodécimo grado</span></div>
      </footer>
    </div>
  )
}

export type { Section }
