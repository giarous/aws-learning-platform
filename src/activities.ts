import type { Lesson } from '../content/lessons.ts'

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
  let state = 'Ready'
  let resized = false
  let startedAfterResize = false
  root.innerHTML = `<h3>Practice the EC2 lifecycle</h3><p>Launch an instance, stop it, change its size, start it again, and terminate it.</p>
    <div class="actions">${['Launch', 'Stop', 'Resize', 'Start', 'Terminate', 'Reset'].map(action => `<button class="button" data-action="${action}">${action}</button>`).join('')}</div>
    <div class="activity-feedback" aria-live="polite"></div>`
  const actions: Record<string, () => void> = {
    Launch: () => { state = 'Running' },
    Stop: () => { state = 'Stopped' },
    Resize: () => { resized = true },
    Start: () => { state = 'Running'; startedAfterResize = resized },
    Terminate: () => { state = 'Terminated' },
    Reset: () => { state = 'Ready'; resized = false; startedAfterResize = false }
  }
  function report() {
    const enabled = {
      Ready: ['Launch'],
      Running: startedAfterResize ? ['Terminate', 'Stop'] : ['Stop'],
      Stopped: resized ? ['Start'] : ['Resize'],
      Terminated: []
    }[state] ?? []
    root.querySelectorAll<HTMLButtonElement>('button').forEach(button => {
      button.disabled = button.dataset.action !== 'Reset' && !enabled.includes(button.dataset.action ?? '')
    })
    root.querySelector('.activity-feedback')!.innerHTML = `<p><strong>${state}</strong> · ${resized ? 't3.small' : 't3.micro'}</p><p>${state === 'Terminated' ? 'Lab complete. The model removed the root volume on termination.' : state === 'Stopped' ? 'Compute stopped. The root volume is retained.' : 'Simulated Amazon Linux instance with EBS storage.'}</p>`
  }
  root.onclick = event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-action]')
    if (button && !button.disabled) {
      actions[button.dataset.action ?? '']?.()
      report()
      if (button.disabled) root.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus()
    }
  }
  report()
}

export function mountActivity(root: HTMLElement, activity: NonNullable<Lesson['activity']>) {
  const bindings = { pricing: bindPricing, responsibility: bindResponsibility, s3: bindStorage, ec2: bindCompute }
  bindings[activity](root)
}
