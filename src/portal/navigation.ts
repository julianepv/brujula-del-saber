import { BookOpen, ClipboardCheck, FlaskConical, Sparkles } from 'lucide-react'

export const learningStops = [
  { id: 'aprende', title: 'Aprende', description: 'Conecta las ideas', icon: BookOpen },
  { id: 'laboratorio', title: 'Laboratorio', description: 'Ponlas a prueba', icon: FlaskConical },
  { id: 'practica', title: 'Práctica', description: 'Aprende del intento', icon: Sparkles },
  { id: 'evaluacion', title: 'Evaluación', description: 'Demuestra lo que sabes', icon: ClipboardCheck },
] as const
