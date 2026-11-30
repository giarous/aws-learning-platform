import assert from 'node:assert/strict'
import { test } from 'node:test'
import { act, availableActions, newLab, type LabAction } from '../src/ec2-lab.ts'

test('EC2 lab verifies blocked access, resize, protection, and cleanup in order', () => {
  let lab = newLab()
  assert.equal(act(lab, 'terminate'), lab)
  const actions: LabAction[] = ['launch', 'monitor', 'test', 'allow', 'test', 'stop', 'resize', 'grow', 'start', 'terminate']
  for (const action of actions) {
    assert.ok(availableActions(lab).includes(action), action)
    lab = act(lab, action)
  }
  assert.equal(lab.type, 't3.small')
  assert.equal(lab.volume, 12)
  assert.equal(lab.state, 'Running')
  assert.equal(lab.prevented, true)
  lab = act(act(lab, 'disable-protection'), 'terminate')
  assert.equal(lab.state, 'Terminated')
  assert.equal(lab.volume, 0)
  assert.deepEqual(act(lab, 'reset'), newLab())
})
