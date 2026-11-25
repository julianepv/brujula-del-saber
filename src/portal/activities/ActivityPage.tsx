import { useId, useRef, useState } from 'react'
import { CheckCircle2, FlaskConical, Lightbulb } from 'lucide-react'
import { ResourceEmbed } from './ResourceEmbed'
import { resources } from './resources'
import './activity.css'

type ActivitySection = 'laboratorio' | 'practica' | 'evaluacion'
type Feedback = 'idle' | 'invalid' | 'wrong' | 'correct'

function Laboratory() {
  return (
    <>
      <header className="page-intro">
        <h1>Laboratorio</h1>
        <p>Una idea se entiende mejor cuando puedes ponerla a prueba. Construye un circuito, cambia una condición y observa qué sucede.</p>
      </header>
      <div className="activity-objective">
        <FlaskConical size={25} strokeWidth={1.7} aria-hidden="true" />
        <p><strong>Tu objetivo:</strong> explicar cómo un circuito cerrado y sus valores de voltaje y resistencia determinan la corriente.</p>
      </div>
      <div className="activity-lab-layout">
        <aside className="activity-lab-guide" aria-label="Guía del experimento">
          <details open>
            <summary>Guía de experimentación</summary>
            <p>Trabaja solo con la batería virtual de corriente continua. No hagas pruebas con enchufes ni con la red eléctrica de casa.</p>
            <ol className="activity-steps">
              <li>
                <h2>Construye y cierra</h2>
                <p>Conecta una batería, cables, una resistencia y un interruptor en una sola trayectoria. Cierra el interruptor y observa el movimiento de las cargas.</p>
              </li>
              <li>
                <h2>Cambia una variable</h2>
                <p>Mantén la resistencia fija y aumenta el voltaje. Después, fija el voltaje y aumenta la resistencia. Compara la corriente en cada caso.</p>
              </li>
              <li>
                <h2>Abre y explica</h2>
                <p>Abre el interruptor. Compara con el circuito cerrado y anota qué ocurre con la corriente y por qué.</p>
              </li>
            </ol>
            <p className="activity-guide-tip">Antes de cada cambio, escribe tu predicción. Después, contrástala con lo que observaste.</p>
          </details>
        </aside>
        <div className="activity-lab-stage">
          <ResourceEmbed provider="PhET" src={resources.phet} title="Circuitos de corriente continua" />
          <p className="activity-stage-tip">¿Necesitas más espacio? Puedes plegar la guía desde su título. En el móvil, gira el dispositivo si te resulta más cómodo.</p>
        </div>
      </div>
      <section className="activity-questions portal-reading" aria-labelledby="lab-questions-title">
        <h2 id="lab-questions-title">Preguntas guía: de la observación a la explicación</h2>
        <ul>
          <li>¿Por qué no circula corriente cuando el interruptor está abierto?</li>
          <li>Si duplicas el voltaje sin cambiar la resistencia, ¿qué predices para la corriente?</li>
          <li>¿Qué sucede al aumentar la resistencia con el mismo voltaje? Relaciónalo con I = V / R.</li>
        </ul>
        <p>Registra tus observaciones en tu cuaderno. El portal no guarda las mediciones de PhET.</p>
      </section>
    </>
  )
}

function LocalPractice() {
  const id = useId()
  const firstAnswer = useRef<HTMLInputElement>(null)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState<Feedback>('idle')
  const isChecked = feedback === 'wrong' || feedback === 'correct'

  function retry() {
    setAnswer('')
    setFeedback('idle')
    firstAnswer.current?.focus()
  }

  return (
    <section className="activity-practice" aria-labelledby={`${id}-title`}>
      <div className="activity-practice__intro">
        <h2 id={`${id}-title`}>Práctica guiada local</h2>
        <p id={`${id}-local`}>Resuelve aquí y revisa la explicación. Tu respuesta no se envía a Wayground ni se guarda al salir de esta sección.</p>
        <div className="activity-formula" aria-label="Corriente igual a voltaje dividido entre resistencia">I = V / R</div>
        <p>Recuerda: el voltaje se mide en voltios (V), la resistencia en ohmios (Ω) y la corriente en amperios (A).</p>
      </div>
      <form
        className="activity-practice__form"
        onSubmit={(event) => {
          event.preventDefault()
          setFeedback(!answer ? 'invalid' : answer === '2' ? 'correct' : 'wrong')
          if (!answer) firstAnswer.current?.focus()
        }}
      >
        <fieldset aria-describedby={`${id}-local${feedback === 'invalid' ? ` ${id}-error` : ''}`}>
          <legend>Una batería de 12 V se conecta a una resistencia de 6 Ω. ¿Qué corriente circula?</legend>
          <div className="activity-answers">
            {[['0.5', '0,5 A'], ['2', '2 A'], ['72', '72 A']].map(([value, label], index) => (
              <label key={value} className={`activity-answer${answer === value ? ' activity-answer--selected' : ''}`}>
                <input
                  ref={index === 0 ? firstAnswer : undefined}
                  type="radio"
                  name={`${id}-current`}
                  value={value}
                  checked={answer === value}
                  onChange={() => {
                    setAnswer(value)
                    setFeedback('idle')
                  }}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {feedback === 'invalid' && <p id={`${id}-error`} className="activity-validation" role="alert">Selecciona una respuesta antes de comprobar.</p>}
        {!isChecked && <button className="portal-button" type="submit">Comprobar respuesta</button>}
        <div role="status" aria-live="polite" aria-atomic="true">
          {feedback === 'wrong' && (
            <div className="activity-feedback">
              <h3>Revisa la relación entre las magnitudes</h3>
              <p>{answer === '0.5'
                ? '0,5 resulta de dividir 6 entre 12: invertiste la relación. Para hallar la corriente, divide el voltaje entre la resistencia, no al revés.'
                : '72 resulta de multiplicar 12 por 6. La ley de Ohm pide dividir el voltaje entre la resistencia para hallar la corriente.'}</p>
              <p>Usa I = V / R. ¿Cuántas veces cabe 6 en 12?</p>
              <button type="button" className="portal-button-secondary" onClick={retry}>Intentar de nuevo</button>
            </div>
          )}
          {feedback === 'correct' && (
            <div className="activity-feedback activity-feedback--correct">
              <h3><CheckCircle2 size={22} strokeWidth={1.7} aria-hidden="true" /> Correcto: circulan 2 A</h3>
              <p className="activity-solution">I = V / R = 12 / 6 = 2 A</p>
              <p><strong>Siguiente concepto:</strong> si el voltaje se mantiene y duplicas la resistencia a 12 Ω, la corriente baja a 1 A. Más resistencia implica menos corriente, con el mismo voltaje.</p>
            </div>
          )}
        </div>
      </form>
    </section>
  )
}

function Practice() {
  return (
    <>
      <header className="page-intro">
        <h1>Práctica</h1>
        <p>Haz una predicción, elige una respuesta y comprende el porqué. Aquí los errores sirven para afinar tus ideas.</p>
      </header>
      <LocalPractice />
      <div className="activity-external-practice">
        <ResourceEmbed
          provider="Wayground"
          src={resources.wayground}
          title="Continúa con la práctica de tu docente"
          description="Este espacio está reservado para la actividad externa de Wayground. Es independiente del ejercicio local de arriba."
        />
      </div>
    </>
  )
}

function Evaluation() {
  const id = useId()
  const [ready, setReady] = useState<boolean[]>([false, false, false])
  const items = [
    'Puedo explicar la diferencia entre un circuito abierto y uno cerrado.',
    'Distingo voltaje, corriente y resistencia, y sus unidades.',
    'Puedo usar I = V / R y justificar una respuesta con mis propias palabras.',
  ]

  return (
    <>
      <header className="page-intro">
        <h1>Evaluación</h1>
        <p>Reúne lo aprendido y prepara tus explicaciones. El formulario de tu docente aparecerá en este espacio cuando esté configurado.</p>
      </header>
      <div className="activity-evaluation-layout">
        <section className="activity-readiness" aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`}><Lightbulb size={25} strokeWidth={1.7} aria-hidden="true" /> Antes de empezar</h2>
          <p>Revisa las indicaciones de tu docente. Cuando el formulario esté disponible, lee cada pregunta y comprueba tus unidades antes de enviar dentro de Google Forms.</p>
          <h3>¿Qué puedes explicar ya?</h3>
          <p id={`${id}-note`}>Esta lista es una autoorientación local, no una calificación. Tus marcas no se envían ni se conservan al salir de esta sección.</p>
          <div className="activity-checklist" role="group" aria-label="Revisión de preparación" aria-describedby={`${id}-note`}>
            {items.map((item, index) => (
              <label key={item}>
                <input
                  type="checkbox"
                  checked={ready[index]}
                  onChange={(event) => setReady(ready.map((value, position) => position === index ? event.target.checked : value))}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
          <p>Si algo aún no está claro, vuelve a Aprende o prueba otra vez en el Laboratorio antes de continuar.</p>
        </section>
        <ResourceEmbed
          provider="Google Forms"
          src={resources.googleForms}
          title="Formulario de evaluación"
          description="Las preguntas y las instrucciones de entrega corresponden al formulario de tu docente. Este portal no confirma envíos ni calificaciones."
        />
      </div>
    </>
  )
}

export function ActivityPage({ section }: { section: ActivitySection }) {
  return (
    <div className="portal-container activity-page">
      {section === 'laboratorio' ? <Laboratory /> : section === 'practica' ? <Practice /> : <Evaluation />}
    </div>
  )
}
