import { useId } from 'react';
import type { TopicId } from './topics';

const descriptions: Record<TopicId, string> = {
  corriente: 'Circuito con pila y lámpara. Las flechas indican corriente convencional por el circuito externo, del polo positivo al negativo.',
  componentes: 'Símbolos eléctricos de una pila, una lámpara, una resistencia y un interruptor abierto.',
  'abierto-cerrado': 'Comparación de un interruptor abierto, sin contacto, y uno cerrado, con contacto.',
  vir: 'Relación de la ley de Ohm: voltaje igual a corriente por resistencia. Ejemplo ideal de 3 voltios, 100 ohmios y 30 miliamperios.',
  conductores: 'Comparación conceptual: las cargas pueden desplazarse en un conductor; en un aislante no se desplazan con facilidad.',
  'series-paralelos': 'Dos resistencias en un solo camino en serie y dos resistencias en ramas diferentes en paralelo.',
};

function Battery() {
  return (
    <g>
      <path d="M65 48V87 M65 108V170 M47 87H83 M55 108H75" />
      <text x="36" y="79" className="diagram-annotation">+</text>
      <text x="38" y="124" className="diagram-annotation">−</text>
    </g>
  );
}

function Lamp({ x = 282, y = 110, lit = false }: { x?: number; y?: number; lit?: boolean }) {
  return (
    <g className={lit ? 'diagram-lamp is-lit' : 'diagram-lamp'}>
      <circle cx={x} cy={y} r="20" />
      <path d={`M${x - 13} ${y - 13}l26 26 M${x - 13} ${y + 13}l26 -26`} />
    </g>
  );
}

function Switch({ closed, x = 150, y = 48 }: { closed: boolean; x?: number; y?: number }) {
  return (
    <g>
      <path d={`M${x} ${y}l44 ${closed ? 0 : -24}`} />
      <circle cx={x} cy={y} r="3" className="diagram-node" />
      <circle cx={x + 44} cy={y} r="3" className="diagram-node" />
    </g>
  );
}

function CurrentDiagram() {
  return (
    <>
      <Battery />
      <path d="M65 48H282V90 M282 130V170H65" />
      <Lamp lit />
      <g className="diagram-accent">
        <path d="M153 48h37m-8 -7 8 7 -8 7 M196 170h-37m8 -7 -8 7 8 7" />
        {[106, 230].map((x) => <circle key={x} cx={x} cy="48" r="4" />)}
        {[106, 230].map((x) => <circle key={x} cx={x} cy="170" r="4" />)}
      </g>
      <text x="172" y="105" textAnchor="middle">Corriente</text>
      <text x="172" y="126" textAnchor="middle">convencional</text>
    </>
  );
}

function ComponentsDiagram() {
  return (
    <>
      <g transform="translate(0 -12)">
        <path d="M84 45V62 M62 62h44 M72 76h24 M84 76v20" />
        <text x="84" y="124" textAnchor="middle">Pila</text>
        <path d="M266 45v13 M266 98v12" />
        <Lamp x={266} y={78} />
        <text x="266" y="137" textAnchor="middle">Lámpara</text>
      </g>
      <path d="M43 167h18 M107 167h18" />
      <rect x="61" y="155" width="46" height="24" />
      <text x="84" y="204" textAnchor="middle">Resistencia</text>
      <path d="M224 167h20 M288 167h20" />
      <Switch x={244} y={167} closed={false} />
      <text x="266" y="204" textAnchor="middle">Interruptor</text>
    </>
  );
}

function SwitchComparison() {
  return (
    <>
      <text x="30" y="48">Abierto</text>
      <path d="M160 55h25 M229 55h63" />
      <Switch x={185} y={55} closed={false} />
      <text x="30" y="141">Cerrado</text>
      <path d="M160 148h25 M229 148h63" />
      <Switch x={185} y={148} closed />
      <text x="225" y="195" textAnchor="middle" className="diagram-annotation">El contacto cambia el camino</text>
    </>
  );
}

function CircuitDiagram({ closed }: { closed: boolean }) {
  return (
    <>
      <Battery />
      <path d="M65 48h85 M194 48h88v42 M282 130v40H65" />
      <Switch closed={closed} />
      <Lamp lit={closed} />
      {closed && (
        <path className="diagram-current" d="M65 48H282V90 M282 130V170H65" />
      )}
      <text x="172" y="115" textAnchor="middle">{closed ? 'Circula corriente' : 'Sin corriente'}</text>
      <text x="172" y="140" textAnchor="middle" className="diagram-annotation">Pila · lámpara · interruptor</text>
    </>
  );
}

function OhmDiagram() {
  return (
    <>
      <text x="180" y="64" textAnchor="middle" className="diagram-equation">V = I · R</text>
      <path d="M46 122h99 M215 122h99" />
      <rect x="145" y="107" width="70" height="30" />
      <path className="diagram-accent" d="M65 100h50m-8 -6 8 6 -8 6" />
      <text x="87" y="83" textAnchor="middle">I = 30 mA</text>
      <text x="180" y="162" textAnchor="middle">R = 100 Ω</text>
      <path className="diagram-accent" d="M46 171v15h268v-15" />
      <text x="180" y="209" textAnchor="middle">V = 3 V · ejemplo ideal</text>
    </>
  );
}

function MaterialsDiagram() {
  return (
    <>
      <text x="28" y="38">Conductor</text>
      <rect x="28" y="52" width="304" height="43" rx="8" />
      {[55, 96, 137, 178, 219, 260].map((x) => (
        <g key={x} className="diagram-accent">
          <circle cx={x} cy="74" r="4" />
          <path d={`M${x + 9} 74h17m-5 -5 5 5 -5 5`} />
        </g>
      ))}
      <text x="28" y="141">Aislante</text>
      <rect x="28" y="155" width="304" height="43" rx="8" />
      {[55, 96, 137, 178, 219, 260, 301].map((x) => (
        <g key={x}>
          <circle cx={x} cy="177" r="10" className="diagram-bound" />
          <circle cx={x} cy="177" r="3" />
        </g>
      ))}
    </>
  );
}

function BranchesDiagram() {
  return (
    <>
      <text x="24" y="31">Serie</text>
      <path d="M30 62h67 M147 62h66 M263 62h67" />
      <rect x="97" y="51" width="50" height="22" />
      <rect x="213" y="51" width="50" height="22" />
      <text x="24" y="111">Paralelo</text>
      <path d="M30 166h47 M283 166h47 M77 166v-30h78 M205 136h78v60h-78 M155 196H77v-30" />
      <rect x="155" y="125" width="50" height="22" />
      <rect x="155" y="185" width="50" height="22" />
      <circle cx="77" cy="166" r="3" className="diagram-node" />
      <circle cx="283" cy="166" r="3" className="diagram-node" />
      <g className="diagram-accent">
        <path d="M111 136h22m-6 -5 6 5 -6 5 M111 196h22m-6 -5 6 5 -6 5" />
      </g>
    </>
  );
}

export function TopicDiagram({ topicId, closed }: { topicId: TopicId; closed?: boolean }) {
  const titleId = useId();
  const interactiveCircuit = topicId === 'abierto-cerrado' && closed !== undefined;
  const description = interactiveCircuit
    ? `Circuito ${closed ? 'cerrado: interruptor en contacto y lámpara encendida' : 'abierto: interruptor sin contacto y lámpara apagada'}.`
    : descriptions[topicId];

  return (
    <svg className="topic-diagram" viewBox="0 0 360 230" role="img" aria-labelledby={titleId}>
      <title id={titleId}>{description}</title>
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {topicId === 'corriente' && <CurrentDiagram />}
        {topicId === 'componentes' && <ComponentsDiagram />}
        {topicId === 'abierto-cerrado' && (interactiveCircuit ? <CircuitDiagram closed={closed} /> : <SwitchComparison />)}
        {topicId === 'vir' && <OhmDiagram />}
        {topicId === 'conductores' && <MaterialsDiagram />}
        {topicId === 'series-paralelos' && <BranchesDiagram />}
      </g>
    </svg>
  );
}
