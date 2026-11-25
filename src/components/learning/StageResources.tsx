import type { Dispatch } from 'react'
import type { LearningEvent, Stage } from '../../learning/journey'
import { RouteLink } from './RouteNavigation'

const summaries = {
  concepto: 'Recursos para comprender · leer instrucciones',
  observacion: 'PhET · instrucciones de exploración',
  practica: 'Wayground · instrucciones de práctica',
  cierre: 'Google Forms · instrucciones de evaluación final',
}

export function StageResources({ stage, dispatch }: {
  stage: Exclude<Stage, 'autoevaluacion'>
  dispatch: Dispatch<LearningEvent>
}) {
  return <details className="resource" open={stage === 'observacion' || stage === 'cierre'}>
    <summary>{summaries[stage]}</summary>
    {stage === 'concepto' && <>
      <p><strong>Canva / Genially:</strong> presentación para reconocer pila, conductores, receptor e interruptor. <strong>Video:</strong> observa el recorrido del lazo. <strong>Imagen:</strong> compara el circuito abierto y cerrado con el esquema local de arriba.</p>
      <p className="pending">Enlace del docente pendiente para Canva, Genially, video e imagen.</p>
      <p>Mientras tanto: identifica los 4 componentes en el esquema y explica qué parte interrumpe el camino.</p>
    </>}
    {stage === 'observacion' && <>
      <p>Propósito: contrastar tu predicción en el laboratorio virtual de circuitos de corriente continua.</p>
      <p className="pending">Enlace del docente pendiente · PhET.</p>
      <p>Puedes ensayar la misma relación con el esquema local de <RouteLink to="concepto" dispatch={dispatch}>Comprender</RouteLink>. Esa demostración no confirma una actividad en PhET.</p>
    </>}
    {stage === 'practica' && <>
      <p>Propósito: practicar con preguntas formativas y revisar la retroalimentación del docente. Lee la explicación antes de repetir una pregunta.</p>
      <p className="pending">Enlace del docente pendiente · Wayground.</p>
      <p>La pregunta de esta página es una demo independiente, no una pantalla ni un resultado de Wayground.</p>
    </>}
    {stage === 'cierre' && <>
      <p>Propósito: entregar al docente una explicación del circuito abierto y cerrado, identificar sus componentes y justificar tu observación.</p>
      <p className="pending">Enlace del docente pendiente · Google Forms.</p>
      <p>Cuando el docente comparta el formulario, ábrelo y envía tus respuestas allí. Esta demo no envía respuestas, no muestra resultados externos ni confirma entregas.</p>
    </>}
  </details>
}
