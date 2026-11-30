import type { Lesson } from '../content/lessons.ts'
import { act, availableActions, newLab, type LabAction } from './ec2-lab.ts'

function bindPricing(root: HTMLElement) {
  root.innerHTML = `<h3>Estimate a monthly workload</h3><p>Adjust usage with example rates of $0.04/hour and $0.10/GB-month.</p>
    <div class="fields"><label>Compute hours<input type="number" min="0" max="744" value="120"></label>
    <label>Storage in GB<input type="number" min="0" max="1000000" value="30"></label></div>
    <output aria-live="polite"></output><small>Illustrative rates. Transfer, requests, taxes, and discounts are outside this model.</small>`
  const [hours, storage] = root.querySelectorAll('input')
  function calculate() {
    const compute = hours.valueAsNumber
    const capacity = storage.valueAsNumber
    root.querySelector('output')!.textContent = Number.isFinite(compute) && Number.isFinite(capacity) && hours.validity.valid && storage.validity.valid
      ? `Example total: ${(compute * 0.04 + capacity * 0.10).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}`
      : 'Enter 0–744 hours and 0–1,000,000 GB.'
  }
  root.addEventListener('input', calculate)
  calculate()
}

function bindResponsibility(root: HTMLElement) {
  const cases = {
    ec2: [
      ['Physical servers', 'aws', 'AWS maintains the host hardware.'],
      ['Guest OS updates', 'customer', 'The customer controls the instance operating system.'],
      ['Instance security group rules', 'customer', 'The customer defines which traffic is allowed.']
    ],
    s3: [
      ['Physical storage hardware', 'aws', 'AWS operates the infrastructure behind the service.'],
      ['Storage service software', 'aws', 'AWS operates the software that provides the managed service.'],
      ['Bucket access policy', 'customer', 'The customer decides which identities can access data.']
    ]
  }
  root.innerHTML = `<h3>Who owns this task?</h3><p>Assign each task to AWS or the customer and check your reasoning.</p><label>Service<select><option value="ec2">Amazon EC2</option><option value="s3">Amazon S3</option></select></label><div class="assignment"></div>`
  const service = root.querySelector('select')!
  const rows = root.querySelector<HTMLElement>('.assignment')!
  function renderRows() {
    const tasks = cases[service.value === 's3' ? 's3' : 'ec2']
    rows.innerHTML = `<form>${tasks.map(([task], index) => `<label class="assignment-row">${task}<select name="task-${index}" required><option value="">Choose owner</option><option value="aws">AWS</option><option value="customer">Customer</option></select></label>`).join('')}<button class="button primary">Check assignments</button><div class="activity-feedback" aria-live="polite"></div></form>`
    rows.querySelector('form')!.onsubmit = event => {
      event.preventDefault()
      const data = new FormData(event.currentTarget as HTMLFormElement)
      rows.querySelector('.activity-feedback')!.innerHTML = tasks.map(([task, answer, reason], index) =>
        `<p><strong>${task} · ${data.get(`task-${index}`) === answer ? 'Correct' : 'Review'}</strong><br>${reason}</p>`).join('')
    }
  }
  service.onchange = renderRows
  renderRows()
}

function bindStorage(root: HTMLElement) {
  let versions = 0
  root.innerHTML = `<h3>Explore a versioned bucket</h3><p>Upload a report, replace it, then inspect the retained version.</p>
    <div class="actions"><button class="button primary" data-upload>Upload report</button><button class="button" data-reset>Reset simulation</button></div><div class="activity-feedback" aria-live="polite"></div>`
  const upload = root.querySelector<HTMLButtonElement>('[data-upload]')!
  function report() {
    upload.textContent = versions === 0 ? 'Upload report' : 'Replace report'
    upload.disabled = versions === 2
    root.querySelector('.activity-feedback')!.innerHTML = versions === 0
      ? '<p>Bucket: workshop-reports · Private · Versioning enabled · No objects</p>'
      : `<p>Object key: exports/report.csv</p><ul>${versions === 2 ? '<li>Version 2 — Current</li>' : ''}<li>Version 1 — ${versions === 2 ? 'Retained' : 'Current'}</li></ul>`
  }
  upload.onclick = () => { versions++; report() }
  root.querySelector<HTMLButtonElement>('[data-reset]')!.onclick = () => { versions = 0; report() }
  report()
}

function bindCompute(root: HTMLElement) {
  let lab = newLab()
  const labels: Record<LabAction, string> = {
    launch: 'Launch', monitor: 'Inspect monitoring', test: 'Test HTTP', allow: 'Allow training client',
    stop: 'Stop', resize: 'Change instance type', grow: 'Grow volume', start: 'Start',
    terminate: 'Terminate', 'disable-protection': 'Disable protection', reset: 'Reset lab'
  }
  root.innerHTML = `<h3>EC2 lab · Manage a web server</h3>
    <p>Launch and monitor a virtual server, test a network rule, resize compute and storage, and verify cleanup.</p>
    <dl class="lab-state"></dl><p class="activity-feedback" role="status"></p>
    <div class="actions">${Object.entries(labels).map(([action, label]) => `<button type="button" class="button" data-action="${action}">${label}</button>`).join('')}</div>`
  const statePanel = root.querySelector('.lab-state')!
  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-action]')

  function report() {
    const details = [
      ['Instance state', lab.state], ['Instance type', lab.type],
      ['EBS root volume', lab.state === 'Ready' ? 'Not allocated' : lab.volume ? `${lab.volume} GiB` : 'Deleted'],
      ['Inbound HTTP', lab.open ? 'Training client only' : 'Blocked'],
      ['Termination protection', lab.protection ? 'Enabled' : 'Disabled']
    ]
    statePanel.innerHTML = details.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')
    root.querySelector('.activity-feedback')!.textContent = lab.message
    const enabled = availableActions(lab)
    buttons.forEach(button => { button.disabled = !enabled.includes(button.dataset.action as LabAction) })
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    lab = act(lab, button.dataset.action as LabAction)
    report()
    if (button.disabled) root.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus()
  }))
  report()
}

function bindCapacity(root: HTMLElement) {
  root.innerHTML = `<h3>Compare fixed and elastic capacity</h3>
    <p>Move demand above and below the fixed pool. This model assumes capacity adjusts immediately and each server handles 10 requests per second.</p>
    <label>Requests per second <input type="range" min="0" max="120" value="60"></label>
    <p class="activity-feedback" role="status"></p>
    <div class="capacity-bars"><label>Fixed pool <meter min="0" max="120" value="60"></meter></label>
    <label>Elastic pool <meter min="0" max="120" value="60"></meter></label></div>`
  const input = root.querySelector('input')!
  const [fixed, elastic] = root.querySelectorAll('meter')
  function report() {
    const demand = input.valueAsNumber
    const elasticServers = Math.ceil(demand / 10)
    fixed.value = Math.min(demand, 60)
    elastic.value = demand
    root.querySelector('.activity-feedback')!.textContent =
      `${demand} requests per second. Fixed pool: 6 servers, ${Math.max(0, 60 - demand)} spare capacity, ${Math.max(0, demand - 60)} unserved. Elastic pool: ${elasticServers} servers, ${elasticServers * 10 - demand} spare capacity.`
  }
  input.addEventListener('input', report)
  report()
}

function bindAvailability(root: HTMLElement) {
  root.innerHTML = `<h3>Test a zone outage</h3>
    <p>Compare a single-zone origin with a two-zone deployment. The model assumes healthy routing and replicated data in the two-zone setup.</p>
    <label>Deployment <select><option value="one">Zone A only</option><option value="two">Zones A and B</option></select></label>
    <label class="choice"><input type="checkbox"> Simulate Zone A outage</label>
    <div class="lab-state"></div><p class="activity-feedback" role="status"></p>`
  const select = root.querySelector('select')!
  const outage = root.querySelector('input')!
  function report() {
    const twoZones = select.value === 'two'
    const zoneA = outage.checked ? 'Unavailable' : 'Healthy'
    const zoneB = twoZones ? 'Healthy' : 'No origin'
    root.querySelector('.lab-state')!.innerHTML = `<div>Zone A <strong>${zoneA}</strong></div><div>Zone B <strong>${zoneB}</strong></div>`
    root.querySelector('.activity-feedback')!.textContent = outage.checked
      ? twoZones ? 'Zone B can continue serving requests.' : 'The only origin is unavailable.'
      : 'The origin can serve requests.'
  }
  root.addEventListener('change', report)
  report()
}

export function mountActivity(root: HTMLElement, activity: NonNullable<Lesson['activity']>) {
  const bindings = { pricing: bindPricing, responsibility: bindResponsibility, s3: bindStorage, ec2: bindCompute, capacity: bindCapacity, availability: bindAvailability }
  bindings[activity](root)
}
