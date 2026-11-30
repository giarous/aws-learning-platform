import type { Diagram } from '../content/diagrams.ts'
import { escape } from './escape.ts'

export function diagram(figure: Diagram) {
  return `<figure class="technical-figure">
    <figcaption><strong>${escape(figure.title)}</strong><p>${escape(figure.description)}</p></figcaption>
    <ol class="diagram-layers">${figure.layers.map(layer => `<li>
      <span class="diagram-label">${escape(layer.label)}</span>
      <ul>${layer.nodes.map(node => `<li>${escape(node)}</li>`).join('')}</ul>
    </li>`).join('')}</ol>
  </figure>`
}
