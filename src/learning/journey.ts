export const stages = [
  { id: 'concepto', label: 'Comprender', detail: 'La idea esencial', title: 'Todo empieza con un camino', minutes: 5 },
  { id: 'observacion', label: 'Observar', detail: 'Exploración con PhET', title: 'Cambia una cosa. Observa qué pasa.', minutes: 8 },
  { id: 'practica', label: 'Practicar', detail: 'Respuesta y orientación', title: 'Una respuesta, una explicación', minutes: 5 },
  { id: 'autoevaluacion', label: 'Autoevaluarte', detail: 'Reconoce lo que necesitas', title: '¿Puedes explicarlo sin mirar?', minutes: 3 },
  { id: 'cierre', label: 'Cerrar', detail: 'Prepara tu explicación', title: 'Lleva tu explicación al cierre', minutes: 6 },
] as const

export type Stage = typeof stages[number]['id']
export type Answer = 'cerrado' | 'abierto' | 'sin-pila'
export type Confidence = 'apoyo' | 'practicando' | 'listo'
type FocusTarget = 'main' | 'heading' | 'answer' | 'confidence' | null

export const practiceMessages = {
  initial: 'Elige una opción. Si lo necesitas, recibirás una pista y un nuevo intento.',
  blank: 'Elige una respuesta antes de comprobar.',
  retry: 'Elige de nuevo; puedes revisar el circuito antes de responder.',
  hint: 'Todavía no. Pista: sigue el cable desde un polo de la pila. ¿La separación del interruptor permite volver al otro polo? Vuelve a intentarlo.',
  correct: '¡Bien razonado! Con el interruptor cerrado hay un camino continuo: circula corriente y la bombilla enciende. Sigue a la autoevaluación y explica esta relación con tus palabras.',
  explanation: 'Vamos paso a paso: la pila aporta energía, pero solo un camino cerrado permite la corriente. Al abrir el interruptor, la bombilla se apaga. Revisa la observación y después continúa a la autoevaluación; no hay calificación en esta demo.',
} as const

export const confidenceMessages = {
  initial: 'Tu confianza no es una nota. Elige una opción para decidir tu siguiente paso.',
  blank: 'Selecciona cómo te sientes para recibir una orientación.',
  apoyo: 'Puedes avanzar a tu ritmo. Vuelve a Comprender y recorre el cable con el dedo; después abre y cierra el interruptor en el esquema local.',
  practicando: 'Vas construyendo la idea. Repite la observación y explica por qué una interrupción apaga la bombilla antes del cierre.',
  listo: 'Buen punto de partida. Antes del formulario final, explica sin mirar cómo cambian la corriente y la bombilla al abrir el interruptor.',
} as const

export interface LearningState {
  activeStage: Stage
  reviewed: Stage[]
  circuitClosed: boolean
  practice: {
    answer: Answer | ''
    attempts: number
    phase: 'answering' | 'hint' | 'finished'
    feedback: keyof typeof practiceMessages
  }
  confidence: Confidence | ''
  guidance: keyof typeof confidenceMessages
  focusTarget: FocusTarget
  focusVersion: number
}

export type LearningEvent =
  | { type: 'navigate'; hash: string }
  | { type: 'review' }
  | { type: 'toggle-circuit' }
  | { type: 'answer'; answer: Answer }
  | { type: 'submit-answer' }
  | { type: 'retry' }
  | { type: 'confidence'; confidence: Confidence }
  | { type: 'request-guidance' }

function stageFromHash(hash: string): Stage {
  return stages.find((stage) => `#${stage.id}` === hash)?.id ?? 'concepto'
}

export function createLearningState(hash: string): LearningState {
  return {
    activeStage: stageFromHash(hash), reviewed: [], circuitClosed: false,
    practice: { answer: '', attempts: 0, phase: 'answering', feedback: 'initial' },
    confidence: '', guidance: 'initial',
    focusTarget: hash === '#contenido' ? 'main' : null, focusVersion: 0,
  }
}

function withFocus(state: LearningState, target: FocusTarget): LearningState {
  return { ...state, focusTarget: target, focusVersion: state.focusVersion + 1 }
}

// Pure transitions: no persistence, scores, network calls or platform results.
export function learningReducer(state: LearningState, event: LearningEvent): LearningState {
  switch (event.type) {
    case 'navigate':
      return withFocus({
        ...state,
        activeStage: event.hash === '#contenido' ? state.activeStage : stageFromHash(event.hash),
      }, event.hash === '#contenido' ? 'main' : 'heading')
    case 'review':
      return state.reviewed.includes(state.activeStage) ? state : {
        ...state, reviewed: [...state.reviewed, state.activeStage],
      }
    case 'toggle-circuit':
      return { ...state, circuitClosed: !state.circuitClosed }
    case 'answer':
      if (state.practice.phase !== 'answering') return state
      return { ...state, practice: {
        ...state.practice, answer: event.answer,
        feedback: state.practice.attempts ? 'retry' : 'initial',
      } }
    case 'submit-answer': {
      const practice = state.practice
      if (practice.phase !== 'answering') return state
      if (!practice.answer) {
        return withFocus({ ...state, practice: { ...practice, feedback: 'blank' } }, 'answer')
      }
      const attempts = practice.attempts + 1
      const correct = practice.answer === 'cerrado'
      const feedback = correct ? 'correct' : attempts === 1 ? 'hint' : 'explanation'
      return { ...state, practice: {
        ...practice, attempts, feedback, phase: feedback === 'hint' ? 'hint' : 'finished',
      } }
    }
    case 'retry':
      if (state.practice.phase !== 'hint') return state
      return withFocus({ ...state, practice: {
        ...state.practice, answer: '', phase: 'answering', feedback: 'retry',
      } }, 'answer')
    case 'confidence':
      return { ...state, confidence: event.confidence, guidance: 'initial' }
    case 'request-guidance':
      return state.confidence ? { ...state, guidance: state.confidence } : withFocus({
        ...state, guidance: 'blank',
      }, 'confidence')
  }
}
