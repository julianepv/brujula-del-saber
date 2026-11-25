import type { Dispatch, Ref } from 'react'
import { stages } from '../../learning/journey'
import type { LearningEvent, LearningState, Stage } from '../../learning/journey'
import { CircuitIllustration } from './CircuitIllustration'
import { PracticeCheckpoint } from './PracticeCheckpoint'
import { SelfAssessment } from './SelfAssessment'
import { StageResources } from './StageResources'
import { RouteLink } from './RouteNavigation'

const actions: Record<Stage, { to: Stage; label: string }[]> = {
  concepto: [{ to: 'observacion', label: 'Siguiente: observar el circuito →' }],
  observacion: [{ to: 'practica', label: 'Siguiente: comprobar mi idea →' }],
  practica: [
    { to: 'autoevaluacion', label: 'Siguiente: reconocer cómo voy →' },
    { to: 'observacion', label: 'Revisar la observación' },
  ],
  autoevaluacion: [
    { to: 'cierre', label: 'Siguiente: preparar el cierre →' },
    { to: 'concepto', label: 'Volver a comprender' },
  ],
  cierre: [{ to: 'practica', label: 'Revisar mi explicación en la práctica' }],
}

export function StageView({ state, dispatch, headingRef }: {
  state: LearningState
  dispatch: Dispatch<LearningEvent>
  headingRef: Ref<HTMLHeadingElement>
}) {
  const index = stages.findIndex((stage) => stage.id === state.activeStage)
  const stage = stages[index]
  const reviewed = state.reviewed.includes(stage.id)
  return <article aria-label="Actividad de la etapa">
    <section id={stage.id} aria-labelledby={`titulo-${stage.id}`}>
      <div className="stage-label">
        <span className="eyebrow">{`${String(index + 1).padStart(2, '0')} · ${stage.label}`}</span>
        <span className="estimate">Tiempo estimado: {stage.minutes} min</span>
      </div>
      <h2 id={`titulo-${stage.id}`} tabIndex={-1} ref={headingRef}>{stage.title}</h2>
      {stage.id === 'concepto' && <>
        <p className="lead">La pila transfiere energía a las cargas. Los cables conectan sus dos polos con la bombilla: si el camino es continuo, puede circular corriente.</p>
        <CircuitIllustration closed={state.circuitClosed} onToggle={() => dispatch({ type: 'toggle-circuit' })} />
        <div className="checkpoint">
          <h3>Tu punto de orientación</h3>
          <p>“Cerrado” significa camino completo, no interruptor apagado. La bombilla transforma energía eléctrica en luz y calor; no consume la corriente.</p>
        </div>
      </>}
      {stage.id === 'observacion' && <>
        <p>Tu propósito es relacionar la continuidad del camino con la corriente, no adivinar una calificación.</p>
        <ol className="instructions">
          <li><strong>Predice:</strong> ¿encenderá la bombilla si el interruptor está abierto?</li>
          <li><strong>Construye en PhET:</strong> conecta una pila, cables, una bombilla y un interruptor en un solo lazo.</li>
          <li><strong>Observa:</strong> abre y cierra solo el interruptor. Compara la bombilla y el movimiento de cargas que muestra el simulador.</li>
          <li><strong>Explica:</strong> anota en papel “cuando abro…, porque…”. No cambies la pila ni la bombilla durante la comparación.</li>
        </ol>
      </>}
      {stage.id === 'practica' && <>
        <p>Usa lo observado. Esta pregunta ofrece orientación local; no genera puntos ni resultados de Wayground.</p>
        <PracticeCheckpoint practice={state.practice} dispatch={dispatch} />
      </>}
      {stage.id === 'autoevaluacion' && <>
        <p>Piensa en tu explicación del circuito, no en acertar por casualidad. Ninguna respuesta te impide continuar.</p>
        <SelfAssessment state={state} dispatch={dispatch} />
      </>}
      {stage.id === 'cierre' && <p>Integra lo que leíste, observaste y revisaste. Prepara en papel una respuesta: ¿por qué una pila conectada no basta si el circuito está abierto?</p>}
      {stage.id !== 'autoevaluacion' && <StageResources key={stage.id} stage={stage.id} dispatch={dispatch} />}
      {stage.id === 'observacion' && <div className="checkpoint">
        <h3>Antes de seguir</h3>
        <p>¿Qué cambió: la pila o la continuidad del cable? Usa esa evidencia en la siguiente pregunta.</p>
      </div>}
      {stage.id === 'cierre' && <div className="checkpoint">
        <h3>Revisa tu explicación</h3>
        <p>Nombra la fuente de energía, el camino continuo y el cambio de la bombilla. Si te falta una relación, puedes volver a cualquier etapa.</p>
      </div>}
      <div className="actions">
        {actions[stage.id].map((action, actionIndex) => <RouteLink
          key={action.to} className={`action${actionIndex === 0 ? ' primary' : ''}`}
          to={action.to} dispatch={dispatch}>{action.label}</RouteLink>)}
        <button className="review" id={`revisar-${stage.id}`} type="button" disabled={reviewed}
          onClick={() => dispatch({ type: 'review' })}>
          {reviewed ? 'Revisado en esta demo' : 'Marcar como revisado'}
        </button>
      </div>
    </section>
  </article>
}
