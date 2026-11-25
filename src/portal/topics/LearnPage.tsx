import { useId, useState } from 'react';
import { ArrowLeft, ArrowRight, FlaskConical } from 'lucide-react';
import { ResourceEmbed } from '../activities/ResourceEmbed';
import { resources } from '../activities/resources';
import { TopicDiagram } from './TopicDiagram';
import { CurrentExperience } from './CurrentExperience';
import { topics } from './topics';
import type { Topic } from './topics';
import './topics.css';

function TopicIndex() {
  return (
    <div className="portal-container topics-page">
      <header className="page-intro topics-intro">
        <h1>Aprende</h1>
        <p>Un circuito, seis formas de entenderlo. Elige una idea, observa su esquema y comprueba lo que has descubierto.</p>
      </header>

      <div className="topic-collection">
        <CurrentExperience showLessonLink />
        {topics.filter((topic) => topic.id !== 'corriente').map((topic) => (
          <a
            key={topic.id}
            className={`topic-entry topic-entry--${topic.id}`}
            href={`#aprende/${topic.id}`}
            aria-label={`Explorar ${topic.title}`}
          >
            <div className="topic-entry-media" aria-hidden="true">
              <TopicDiagram topicId={topic.id} />
            </div>
            <div className="topic-entry-copy">
              <h2>{topic.title}</h2>
              <p>{topic.summary}</p>
              <span className="topic-entry-action">Explorar el tema <ArrowRight size={19} strokeWidth={1.8} aria-hidden="true" /></span>
            </div>
          </a>
        ))}
      </div>
      <p className="topics-safety">Trabajaremos con modelos de circuitos de corriente continua y pilas de bajo voltaje. Nunca uses enchufes ni la red eléctrica para experimentar.</p>
    </div>
  );
}

function UnderstandingCheck({ topic }: { topic: Topic }) {
  const [answer, setAnswer] = useState<number | null>(null);
  const questionId = useId();
  const hasAnswer = answer !== null;
  const correct = answer === topic.correctAnswer;

  return (
    <section className="topic-check" aria-labelledby={questionId}>
      <h2 id={questionId}>Comprueba la idea</h2>
      <p>{topic.question}</p>
      <div className="topic-answers" role="group" aria-label={topic.question}>
        {topic.answers.map((option, index) => (
          <button
            key={option}
            type="button"
            className="topic-answer"
            aria-pressed={answer === index}
            onClick={() => setAnswer(index)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="topic-feedback" role="status" aria-atomic="true">
        {hasAnswer && (
          <p><strong>{correct ? 'Exacto. ' : 'Revisa la idea. '}</strong>{topic.feedback}</p>
        )}
      </div>
      <p className="topic-check-hint">Puedes cambiar tu respuesta. Esta comprobación no guarda una calificación.</p>
    </section>
  );
}

function CircuitExplorer() {
  const [closed, setClosed] = useState(false);
  const statusId = useId();

  return (
    <figure className="topic-figure topic-circuit">
      <TopicDiagram topicId="abierto-cerrado" closed={closed} />
      <figcaption>
        <button
          className="portal-button topic-switch"
          type="button"
          aria-pressed={closed}
          aria-controls={statusId}
          onClick={() => setClosed((previous) => !previous)}
        >
          {closed ? 'Abrir interruptor' : 'Cerrar interruptor'}
        </button>
        <p id={statusId} role="status" aria-atomic="true">
          <strong>{closed ? 'Circuito cerrado.' : 'Circuito abierto.'}</strong>{' '}
          {closed ? 'La corriente circula y la lámpara está encendida.' : 'No circula corriente y la lámpara está apagada.'}
        </p>
      </figcaption>
    </figure>
  );
}

function TopicDetail({ topic }: { topic: Topic }) {
  const nextTopic = topics[topics.indexOf(topic) + 1];

  return (
    <div className="portal-container topics-page topic-detail">
      <a className="portal-text-link topic-back" href="#aprende">
        <ArrowLeft size={19} strokeWidth={1.8} aria-hidden="true" /> Todos los temas
      </a>
      <header className="page-intro topics-intro">
        <h1>{topic.title}</h1>
        <p>{topic.introduction}</p>
      </header>

      {topic.id === 'corriente' && <CurrentExperience />}
      <div className={topic.id === 'corriente' ? 'portal-reading topic-check' : 'topic-observation'}>
        <div className="portal-reading topic-explanation">
          <h2>Observa cómo funciona</h2>
          <p>{topic.explanation}</p>
          <div className="topic-relation">
            <h3>Una idea para recordar</h3>
            <p>{topic.relation}</p>
          </div>
          <h3>Por ejemplo</h3>
          <p>{topic.example}</p>
        </div>
        {topic.id === 'abierto-cerrado' ? (
          <CircuitExplorer />
        ) : topic.id !== 'corriente' ? (
          <figure className="topic-figure">
            <TopicDiagram topicId={topic.id} />
            <figcaption>Esquema conceptual · {topic.title}</figcaption>
          </figure>
        ) : null}
      </div>

      <p className="topic-observation-note"><strong>Ten en cuenta. </strong>{topic.observation}</p>
      <UnderstandingCheck topic={topic} />

      <section className="topic-presentation" aria-labelledby="topic-presentation-heading">
        <h2 id="topic-presentation-heading">Explora la presentación</h2>
        <p>Amplía esta idea con el material de tu docente, aquí mismo en el portal.</p>
        <ResourceEmbed
          provider="Genially"
          src={resources.genially[topic.id]}
          title={`Presentación: ${topic.title}`}
          description="La presentación de este tema aparecerá aquí cuando tu docente configure el enlace."
        />
      </section>

      <nav className="topic-next" aria-label="Continuar aprendiendo">
        {nextTopic ? (
          <a className="portal-text-link topic-next-lesson" href={`#aprende/${nextTopic.id}`}>
            <span><small>Siguiente tema</small>{nextTopic.title}</span>
            <ArrowRight size={21} strokeWidth={1.8} aria-hidden="true" />
          </a>
        ) : (
          <a className="portal-text-link" href="#aprende">
            <ArrowLeft size={19} strokeWidth={1.8} aria-hidden="true" /> Volver a la colección
          </a>
        )}
        <a className="portal-button-secondary topic-lab-link" href="#laboratorio">
          <FlaskConical size={20} strokeWidth={1.8} aria-hidden="true" /> Llevarlo al laboratorio
        </a>
      </nav>
    </div>
  );
}

export function LearnPage({ topicId }: { topicId?: string }) {
  if (!topicId) return <TopicIndex />;
  const topic = topics.find((item) => item.id === topicId);
  if (!topic) {
    return (
      <div className="portal-container topics-page">
        <header className="page-intro">
          <h1>Tema no encontrado</h1>
          <p>Este tema no está en la colección. Vuelve a Aprende para elegir uno de los seis temas disponibles.</p>
        </header>
        <a className="portal-button-secondary" href="#aprende">Volver a Aprende</a>
      </div>
    );
  }
  return <TopicDetail key={topic.id} topic={topic} />;
}

export default LearnPage;
