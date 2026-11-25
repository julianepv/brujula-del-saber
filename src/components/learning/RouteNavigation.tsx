import { Compass } from 'lucide-react'
import type { ComponentProps, Dispatch } from 'react'
import { stages } from '../../learning/journey'
import type { LearningEvent, LearningState, Stage } from '../../learning/journey'

type RouteLinkProps = Omit<ComponentProps<'a'>, 'href'> & {
  to: Stage | 'contenido'
  dispatch: Dispatch<LearningEvent>
}

// Keep native anchors (including modified clicks). Same-hash navigation also focuses.
export function RouteLink({ to, dispatch, children, ...props }: RouteLinkProps) {
  return <a {...props} href={`#${to}`} onClick={(event) => {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
      && window.location.hash === `#${to}`) {
      dispatch({ type: 'navigate', hash: `#${to}` })
    }
  }}>{children}</a>
}

export function RouteNavigation({ state, dispatch }: {
  state: LearningState
  dispatch: Dispatch<LearningEvent>
}) {
  return <aside className="sidebar" aria-label="Ruta de aprendizaje">
    <div className="brand">
      <Compass size={40} strokeWidth={1.5} aria-hidden="true" />
      <span>La Brújula<br />del Saber</span>
    </div>
    <p className="eyebrow">Tu ruta · Física 12.º</p>
    <nav aria-label="Etapas del circuito">
      <ol>{stages.map((stage, index) => <li key={stage.id}>
        <RouteLink id={`nav-${stage.id}`} to={stage.id} dispatch={dispatch}
          aria-current={state.activeStage === stage.id ? 'step' : undefined}>
          <span className="number">{String(index + 1).padStart(2, '0')}</span>
          <span>{stage.label}<small>{stage.detail}</small></span>
        </RouteLink>
      </li>)}</ol>
    </nav>
    <div className="progress-box">
      <strong className="small" id="progreso-texto" aria-live="polite">
        {`${state.reviewed.length} de 5 etapas revisadas · demo local`}
      </strong>
      <progress id="progreso" max={5} value={state.reviewed.length}
        aria-label="Etapas revisadas en esta demo" />
      <p className="small">Tú marcas lo revisado. Al recargar se reinicia; no se guarda ni se envía.</p>
    </div>
  </aside>
}
