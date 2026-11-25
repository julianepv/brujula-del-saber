export type TopicId =
  | 'corriente'
  | 'componentes'
  | 'abierto-cerrado'
  | 'vir'
  | 'conductores'
  | 'series-paralelos';

export interface Topic {
  id: TopicId;
  title: string;
  summary: string;
  introduction: string;
  explanation: string;
  relation: string;
  example: string;
  observation: string;
  question: string;
  answers: string[];
  correctAnswer: number;
  feedback: string;
}

export const topics: Topic[] = [
  {
    id: 'corriente',
    title: 'La corriente',
    summary: 'Sigue el movimiento de las cargas por un camino completo.',
    introduction: 'La corriente eléctrica es la cantidad de carga que atraviesa una sección de un conductor por unidad de tiempo.',
    explanation: 'En un circuito sencillo de corriente continua, una pila mantiene una diferencia de potencial. Si el camino está cerrado, puede circular corriente. En los metales se mueven electrones; el sentido convencional de la corriente es el contrario: del polo positivo al negativo por el circuito externo.',
    relation: 'I = Q / Δt',
    example: 'Si una carga de 2 coulomb atraviesa una sección en 1 segundo, la corriente media es 2 amperios (2 A).',
    observation: 'La corriente no se consume al pasar por una lámpara. La lámpara transforma energía eléctrica en luz y calor.',
    question: 'En un único camino sin ramificaciones, ¿cómo es la corriente antes y después de la lámpara en régimen estable?',
    answers: ['Igual en ambos puntos.', 'Menor después de la lámpara.'],
    correctAnswer: 0,
    feedback: 'La carga se conserva. En un circuito en serie, la misma corriente atraviesa todos sus elementos; lo que se transforma es la energía.',
  },
  {
    id: 'componentes',
    title: 'Componentes',
    summary: 'Identifica qué aporta cada pieza al funcionamiento del circuito.',
    introduction: 'Un circuito reúne una fuente, conductores y receptores. Un interruptor permite controlar si el camino está completo.',
    explanation: 'La pila proporciona una diferencia de potencial. Los cables conectan los elementos; una lámpara transforma energía y una resistencia limita la corriente. Los símbolos de un esquema representan esas funciones sin tener que dibujar los objetos reales.',
    relation: 'Fuente + conexiones + receptor = circuito básico',
    example: 'En un modelo con una pila, una lámpara y un interruptor en serie, abrir el interruptor interrumpe todo el recorrido de la corriente.',
    observation: 'No unas directamente los polos de una pila con un cable: crearías un cortocircuito. Usa un receptor o una resistencia adecuada en el modelo.',
    question: '¿Qué componente mantiene la diferencia de potencial que impulsa la corriente?',
    answers: ['La pila.', 'El interruptor.'],
    correctAnswer: 0,
    feedback: 'La pila es la fuente de energía. El interruptor abre o cierra el camino, pero no genera la diferencia de potencial.',
  },
  {
    id: 'abierto-cerrado',
    title: 'Abierto y Cerrado',
    summary: 'Abre el camino, ciérralo y observa qué cambia en la lámpara.',
    introduction: 'Para que circule corriente en este modelo, debe existir un recorrido continuo entre los dos polos de la pila.',
    explanation: 'Un circuito abierto tiene una interrupción: la corriente no puede completar el recorrido y la lámpara se apaga. Al cerrar el interruptor, el camino queda continuo y la lámpara se enciende. Un circuito cerrado no es lo mismo que un cortocircuito: aquí la corriente atraviesa la lámpara.',
    relation: 'Camino continuo: circula corriente',
    example: 'En el esquema, cambia la posición del interruptor. La pila y la lámpara siguen presentes; solo cambia la continuidad del camino.',
    observation: 'Modelo ideal de corriente continua con una pila y una lámpara. No representa una instalación doméstica.',
    question: 'Si abres el interruptor de este circuito, ¿qué sucede?',
    answers: ['La pila desaparece del circuito.', 'Se interrumpe la corriente y la lámpara se apaga.'],
    correctAnswer: 1,
    feedback: 'La fuente sigue conectada a los cables, pero la abertura impide el paso continuo de corriente. Por eso la lámpara se apaga.',
  },
  {
    id: 'vir',
    title: 'V, I, R (Voltaje, Corriente y Resistencia)',
    summary: 'Relaciona la diferencia de potencial, la corriente y la resistencia.',
    introduction: 'El voltaje (V) es una diferencia de potencial; la corriente (I) mide el flujo de carga y la resistencia (R) expresa la oposición a ese flujo.',
    explanation: 'Para un resistor óhmico a temperatura constante, la ley de Ohm relaciona estas tres magnitudes: V = I · R. El voltaje se mide en voltios (V), la corriente en amperios (A) y la resistencia en ohmios (Ω). No todos los componentes mantienen una resistencia constante.',
    relation: 'V = I · R',
    example: 'Ejemplo ideal: una resistencia de 100 Ω conectada a 3 V conduce I = 3 / 100 = 0,03 A, es decir, 30 mA.',
    observation: 'Con el mismo voltaje, duplicar la resistencia reduce la corriente a la mitad, si el componente sigue siendo óhmico.',
    question: 'Con R constante, ¿qué pasa con I si duplicas V en un resistor óhmico?',
    answers: ['La corriente se duplica.', 'La corriente se reduce a la mitad.'],
    correctAnswer: 0,
    feedback: 'Como I = V / R, al duplicar el voltaje con la misma resistencia también se duplica la corriente.',
  },
  {
    id: 'conductores',
    title: 'Conductores',
    summary: 'Compara materiales que facilitan o dificultan el paso de carga.',
    introduction: 'Los materiales conductores permiten que las cargas se desplacen con facilidad. Los aislantes dificultan ese desplazamiento.',
    explanation: 'En los metales, como el cobre, hay electrones que pueden moverse por el material. El plástico que recubre un cable actúa como aislante en sus condiciones de uso. La resistencia también depende de la longitud, la sección y la temperatura, no solo del material.',
    relation: 'Mismo material: más longitud, más resistencia',
    example: 'Al comparar dos cables de cobre a igual temperatura y con igual sección, el que tiene el doble de longitud tiene aproximadamente el doble de resistencia.',
    observation: 'Un aislante no es una protección absoluta ante cualquier voltaje. Nunca pruebes materiales con enchufes ni con la red eléctrica.',
    question: '¿Por qué suele recubrirse un cable de cobre con plástico?',
    answers: ['Para aumentar la corriente del cobre.', 'Para aislar el conductor y evitar contactos no deseados.'],
    correctAnswer: 1,
    feedback: 'El cobre conduce y el recubrimiento plástico aísla en las condiciones previstas. Cumplen funciones distintas en el mismo cable.',
  },
  {
    id: 'series-paralelos',
    title: 'Series y Paralelos',
    summary: 'Distingue un solo recorrido de un circuito con varios caminos.',
    introduction: 'La forma de conectar los componentes determina cómo se distribuyen la corriente y la diferencia de potencial.',
    explanation: 'En serie hay un único camino: todos los elementos llevan la misma corriente y los voltajes se suman. En paralelo hay ramas entre los mismos dos nodos: cada rama tiene el mismo voltaje y la corriente total es la suma de las corrientes de las ramas.',
    relation: 'Serie: Rtotal = R₁ + R₂',
    example: 'Dos resistencias de 100 Ω equivalen a 200 Ω en serie y a 50 Ω en paralelo. En paralelo: 1/Rtotal = 1/R₁ + 1/R₂.',
    observation: 'Si se abre una rama de un circuito en paralelo ideal, las otras ramas cerradas pueden seguir conduciendo corriente.',
    question: '¿Qué magnitud es igual en dos resistencias conectadas en paralelo a los mismos nodos?',
    answers: ['El voltaje entre sus extremos.', 'La corriente, aunque las resistencias sean distintas.'],
    correctAnswer: 0,
    feedback: 'Las ramas comparten los mismos dos nodos y, por tanto, el mismo voltaje. La corriente de cada rama depende de su resistencia.',
  },
];
