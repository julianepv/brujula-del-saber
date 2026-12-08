import { BookOpen, ClipboardCheck, FlaskConical, PencilLine } from 'lucide-react'

export const courseSections = [
  { id: 'aprende', title: 'Aprende', description: 'Conceptos y principios', number: '01', icon: BookOpen },
  { id: 'laboratorio', title: 'Laboratorio', description: 'Observación y experimentación', number: '02', icon: FlaskConical },
  { id: 'practica', title: 'Práctica', description: 'Problemas y ejercicios', number: '03', icon: PencilLine },
  { id: 'evaluacion', title: 'Evaluación', description: 'Síntesis del aprendizaje', number: '04', icon: ClipboardCheck },
] as const

export const navigation = [
  { id: 'inicio', title: 'Inicio' },
  ...courseSections.map(({ id, title }) => ({ id, title })),
] as const

export type CourseSection = typeof courseSections[number]['id']
