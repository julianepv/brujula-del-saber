import type { Dispatch } from 'react'
import { practiceMessages } from '../../learning/journey'
import type { Answer, LearningEvent, LearningState } from '../../learning/journey'

const options: { value: Answer; label: string }[] = [
  { value: 'cerrado', label: 'Cuando el interruptor cierra el camino completo.' },
  { value: 'abierto', label: 'Cuando el interruptor deja una separación.' },
  { value: 'sin-pila', label: 'Cuando quito la pila, pero dejo los cables unidos.' },
]

export function PracticeCheckpoint({ practice, dispatch }: {
  practice: LearningState['practice']
  dispatch: Dispatch<LearningEvent>
}) {
  const locked = practice.phase !== 'answering'
  return <form onSubmit={(event) => {
    event.preventDefault()
    dispatch({ type: 'submit-answer' })
  }}>
    <fieldset aria-describedby="retroalimentacion" aria-invalid={practice.feedback === 'blank'}>
      <legend>Con pila, cables y bombilla en buen estado, ¿cuándo enciende la bombilla?</legend>
      {options.map((option) => <label className="choice" key={option.value}>
        <input id={`respuesta-${option.value}`} type="radio" name="respuesta" value={option.value}
          autoComplete="off" checked={practice.answer === option.value} disabled={locked}
          onChange={() => dispatch({ type: 'answer', answer: option.value })} />
        {option.label}
      </label>)}
    </fieldset>
    <div className="actions">
      <button className="primary" id="comprobar" type="submit"
        disabled={locked || (practice.attempts > 0 && !practice.answer)}>Comprobar respuesta</button>
      {practice.phase === 'hint' && <button id="reintentar" type="button"
        onClick={() => dispatch({ type: 'retry' })}>Volver a intentar</button>}
    </div>
    <p className="feedback" id="retroalimentacion" aria-live="polite">{practiceMessages[practice.feedback]}</p>
  </form>
}
