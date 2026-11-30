import roadmap from '../content/roadmap.json'
import { extensionQuestions } from '../content/extension-questions.ts'
import { deepDives } from '../content/deep-dives.ts'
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

export const lessons = modules.flatMap(module => module.lessons.map(lesson => {
  const detail = deepDives[lesson.id]
  const question = extensionQuestions[lesson.id]
  return {
    ...lesson, module, detail,
    sections: [...lesson.sections, ...(detail?.sections ?? [])],
    practice: [...lesson.practice, ...(question ? [question] : [])]
  }
}))
