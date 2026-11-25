import type { Dispatch, Ref } from 'react'
import { stages } from '../../learning/journey'
import type { LearningEvent, LearningState } from '../../learning/journey'
import { RouteLink, RouteNavigation } from './RouteNavigation'
import { StageView } from './StageView'

export function LearningPortal({ state, dispatch, mainRef, headingRef }: {
  state: LearningState
  dispatch: Dispatch<LearningEvent>
  mainRef: Ref<HTMLElement>
  headingRef: Ref<HTMLHeadingElement>
}) {
  const index = stages.findIndex((stage) => stage.id === state.activeStage)
  return <div className="learning-portal">
    <RouteLink className="skip" to="contenido" dispatch={dispatch}>Saltar al contenido</RouteLink>
    <div className="prototype">Demo local interactiva · sin conexión a plataformas</div>
    <div className="shell">
      <RouteNavigation state={state} dispatch={dispatch} />
      <main id="contenido" tabIndex={-1} ref={mainRef}>
        <div className="topline">
          <span>Física / Electricidad / Circuitos básicos</span>
          <span id="ubicacion">{`Etapa ${index + 1} de 5 · ${stages[index].label}`}</span>
        </div>
        <header className="unit-header">
          <p className="eyebrow">Una pregunta para orientar el viaje</p>
          <h1>¿Qué necesita una bombilla para encender?</h1>
          <p>Conecta una idea, una observación y una explicación. Al terminar podrás distinguir un circuito abierto de uno cerrado y justificar qué ocurre con la corriente.</p>
        </header>
        <div className="workspace">
          <StageView state={state} dispatch={dispatch} headingRef={headingRef} />
          <aside className="rail" aria-label="Orientación para aprender">
            <div className="rail-block">
              <p className="eyebrow">Tu misión</p>
              <h3>No solo encender.<br />Entender por qué.</h3>
              <p>Relaciona el estado del interruptor con el camino de la corriente.</p>
            </div>
            <div className="rail-block">
              <h3>Un paso a la vez</h3>
              <p>Comprende → observa → practica → autoevalúate → explica.</p>
              <p>Tiempo total estimado: 27 min. Puedes revisar las etapas en cualquier orden.</p>
            </div>
            <div>
              <h3>Equivocarte también orienta</h3>
              <p>Primero una pista; después una explicación y un siguiente paso. Sin puntos ni presión.</p>
            </div>
          </aside>
        </div>
        <footer>Datos locales de demostración · sin identidad de estudiante · el progreso desaparece al recargar.</footer>
      </main>
    </div>
  </div>
}
