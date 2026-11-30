import roadmap from '../content/roadmap.json'
import { foundations, recap, sandbox, welcome } from '../content/lessons.ts'

export const modules = roadmap.map((module, index) => ({
  ...module,
  number: index + 1,
  lessons: ({
    'start-here': [welcome],
    'sandbox-environment': [sandbox],
    'cloud-foundations': [...foundations, recap]
  })[module.id] ?? []
}))

export const lessons = modules.flatMap(module => module.lessons.map(lesson => ({ ...lesson, module })))
