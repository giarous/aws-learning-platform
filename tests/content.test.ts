import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { foundations, recap, sandbox, welcome } from '../content/lessons.ts'

test('roadmap preserves the supplied module order and initial scope', () => {
  const roadmap = JSON.parse(readFileSync(new URL('../content/roadmap.json', import.meta.url), 'utf8'))
  assert.equal(roadmap.length, 23)
  assert.equal(new Set(roadmap.map(module => module.id)).size, 23)
  assert.deepEqual(roadmap.slice(0, 3).map(module => module.id), ['start-here', 'sandbox-environment', 'cloud-foundations'])
  assert.equal(foundations.length, roadmap[2].topics.length)
})

test('published lessons have distinct IDs and valid answer keys', () => {
  const lessons = [welcome, sandbox, ...foundations, recap]
  assert.equal(new Set(lessons.map(lesson => lesson.id)).size, lessons.length)
  for (const lesson of lessons) {
    assert.match(lesson.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.ok(lesson.sections.length && lesson.practice.length)
    for (const item of lesson.practice) {
      assert.ok(item.feedback.trim())
      assert.ok(Number.isInteger(item.correct) && item.correct >= 0 && item.correct < item.options.length)
      assert.equal(new Set(item.options).size, item.options.length)
    }
  }
})

test('each published lesson has objectives and an original worked example', async () => {
  const { deepDives } = await import('../content/deep-dives.ts')
  for (const lesson of [welcome, sandbox, ...foundations, recap]) {
    const detail = deepDives[lesson.id]
    assert.ok(detail, lesson.id)
    assert.ok(detail.objectives.length && detail.sections.length)
    assert.ok(detail.explorer.choices.length >= 2)
    assert.equal(new Set(detail.explorer.choices.map(([label]) => label)).size, detail.explorer.choices.length)
    for (const [, url] of detail.references ?? []) assert.equal(new URL(url).protocol, 'https:')
  }
})
