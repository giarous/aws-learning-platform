import { icon, type Icon } from './icons.ts'

const sceneIcons: Record<string, Icon[]> = {
  welcome: ['book', 'flask', 'check'],
  sandbox: ['lock', 'server', 'check'],
  'introduction-to-computing': ['cube', 'server', 'globe', 'layers'],
  'basic-computing-concepts': ['map', 'search', 'layers', 'cube', 'flask', 'cloud', 'chart'],
  'development-team-roles': ['book', 'map', 'flask', 'server'],
  'what-is-cloud-computing': ['server', 'layers', 'cloud'],
  'advantages-of-cloud-computing': ['chart', 'globe', 'check'],
  'what-is-aws': ['server', 'cube', 'cloud', 'book', 'layers'],
  'aws-pricing': ['flask', 'server', 'cube', 'cloud'],
  'aws-infrastructure': ['globe', 'cloud', 'layers', 'server'],
  'aws-services': ['cube', 'layers', 'globe', 'search', 'chart'],
  'shared-responsibility': ['server', 'layers', 'cube'],
  'amazon-s3': ['cube', 'globe', 'lock', 'layers'],
  'amazon-ec2': ['layers', 'chart', 'globe', 'lock', 'book', 'cube', 'map', 'lock', 'server'],
  'foundations-review': ['server', 'cube', 'lock', 'chart']
}

export function mountExplorer(root: HTMLElement, id: string, scene: {
  title: string
  instruction: string
  choices: [string, string][]
}) {
  const title = document.createElement('h2')
  title.id = 'explorer-title'
  title.textContent = scene.title
  root.setAttribute('aria-labelledby', title.id)

  const instruction = document.createElement('p')
  instruction.textContent = scene.instruction
  const grid = document.createElement('div')
  grid.className = 'explorer-grid'
  const result = document.createElement('div')
  result.className = 'explorer-result'
  result.setAttribute('aria-live', 'polite')
  const resultTitle = document.createElement('strong')
  const resultText = document.createElement('p')
  result.append(resultTitle, resultText)

  const buttons = scene.choices.map(([label], index) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.innerHTML = icon(sceneIcons[id]?.[index] ?? 'layers', 24)
    const name = document.createElement('span')
    name.textContent = label
    button.append(name)
    grid.append(button)
    return button
  })

  function select(index: number) {
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)))
    const [label, explanation] = scene.choices[index]
    resultTitle.textContent = label
    resultText.textContent = explanation
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => select(index)))
  root.append(title, instruction, grid, result)
  select(0)
}
