import { useState } from 'react'
import { CircuitBoard, FileClock, Play } from 'lucide-react'
import './activity.css'

type ResourceEmbedProps = {
  provider: 'Genially' | 'PhET' | 'Wayground' | 'Google Forms'
  src?: string
  title: string
  description?: string
}

export function ResourceEmbed({ provider, src, title, description }: ResourceEmbedProps) {
  const [activeSource, setActiveSource] = useState<string | null>(null)
  const source = src?.trim()
  const isActive = Boolean(source && activeSource === source)
  const isSimulation = provider === 'PhET'

  return (
    <section className={`resource-embed${isSimulation ? ' resource-embed--simulation' : ''}`} aria-label={title}>
      <header className="resource-embed__header">
        <h3>{title}</h3>
        <span>{provider}</span>
      </header>
      {description && <p className="resource-embed__description">{description}</p>}
      {!source ? (
        <div className="resource-embed__pending">
          <FileClock size={32} strokeWidth={1.7} aria-hidden="true" />
          <p className="resource-embed__state">{provider} · enlace pendiente</p>
          <p>Tu docente debe configurar el enlace de este recurso para que puedas usarlo aquí.</p>
          <p>Por ahora, no hay contenido externo cargado ni respuestas que enviar en este espacio.</p>
        </div>
      ) : isActive ? (
        <iframe
          className="resource-embed__frame"
          src={source}
          title={`${title} — ${provider}`}
          loading="lazy"
          allowFullScreen
        />
      ) : (
        <div className="resource-embed__launch">
          <CircuitBoard size={48} strokeWidth={1.7} aria-hidden="true" />
          <p className="resource-embed__state">
            {isSimulation ? 'Tu mesa de experimentación' : 'El recurso, dentro del portal'}
          </p>
          <p>{isSimulation
            ? 'Arma un circuito de corriente continua y pon a prueba tus predicciones.'
            : 'Carga el contenido cuando estés listo para trabajar.'}</p>
          <button className="portal-button resource-embed__load" type="button" onClick={() => setActiveSource(source)}>
            <Play size={19} strokeWidth={1.7} aria-hidden="true" />
            {isSimulation ? 'Cargar simulación PhET' : `Cargar recurso ${provider}`}
          </button>
          <p className="resource-embed__privacy">Al cargar, tu navegador se comunica con {provider}.</p>
        </div>
      )}
      <p className="resource-embed__notice">
        {provider} es una plataforma externa: puede requerir una cuenta o impedir que su contenido se muestre aquí.
        Si ocurre, consulta a tu docente. El portal no puede leer tus respuestas ni confirmar resultados de esa plataforma.
      </p>
    </section>
  )
}
