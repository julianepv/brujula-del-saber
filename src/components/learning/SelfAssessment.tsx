import type { Dispatch } from 'react'
import { confidenceMessages } from '../../learning/journey'
import type { Confidence, LearningEvent, LearningState } from '../../learning/journey'

const options: { value: Confidence; label: string }[] = [
  { value: 'apoyo', label: 'Necesito volver a la idea del camino.' },
  { value: 'practicando', label: 'Lo veo al observar, pero me cuesta explicarlo.' },
  { value: 'listo', label: 'Puedo explicar el cambio y su causa.' },
]

export function SelfAssessment({ state, dispatch }: {
  state: LearningState
  dispatch: Dispatch<LearningEvent>
}) {
  return <form onSubmit={(event) => {
    event.preventDefault()
    dispatch({ type: 'request-guidance' })
  }}>
    <fieldset aria-describedby="orientacion" aria-invalid={state.guidance === 'blank'}>
      <legend>¿Cómo te sientes al explicar por qué se apaga la bombilla?</legend>
      {options.map((option) => <label className="choice" key={option.value}>
        <input id={`confianza-${option.value}`} type="radio" name="confianza" value={option.value}
          autoComplete="off" checked={state.confidence === option.value}
          onChange={() => dispatch({ type: 'confidence', confidence: option.value })} />
        {option.label}
      </label>)}
    </fieldset>
    <button className="primary" id="orientarme" type="submit">Recibir orientación</button>
    <p className="feedback" id="orientacion" aria-live="polite">{confidenceMessages[state.guidance]}</p>
  </form>
}
