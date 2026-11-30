import './styles.css'
import { modules, lessons } from './course.ts'
import { icon, type Icon } from './icons.ts'
import { mountActivity } from './activities.ts'
import { mountExplorer } from './explorer.ts'
import { diagrams } from '../content/diagrams.ts'
import { diagram } from './diagram.ts'
import { escape } from './escape.ts'

const key = 'cloudfield.progress.v1'
const root = document.querySelector<HTMLElement>('#app')!
const moduleIcons: Icon[] = ['book', 'flask', 'cloud', 'server', 'globe', 'lock', 'layers', 'cube']
let progress: { completed: string[]; last: string } = { completed: [], last: '' }

try {
  const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
  if (Array.isArray(saved?.completed)) progress.completed = saved.completed.filter((id: unknown) => typeof id === 'string')
  if (typeof saved?.last === 'string') progress.last = saved.last
  document.documentElement.dataset.theme = localStorage.getItem('cloudfield.theme') === 'dark' ? 'dark' : 'light'
} catch { /* Continue with in-memory progress. */ }

function save() {
  try { localStorage.setItem(key, JSON.stringify(progress)) } catch { /* Progress remains available for this session. */ }
}

const moduleHref = (id: string) => `#/module/${id}`
const lessonHref = (id: string) => `#/lesson/${id}`
const countComplete = (items: { id: string }[]) => items.filter(item => progress.completed.includes(item.id)).length

function heroArt() {
  return `<div class="hero-art" aria-hidden="true"><div class="grid-plane"></div><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div>
  <div class="art-node art-top">${icon('server', 31)}</div><div class="art-node art-left">${icon('globe', 28)}</div><div class="art-node art-right">${icon('cube', 30)}</div>
  <div class="art-center">${icon('cloud', 92)}</div><div class="art-node art-bottom">${icon('lock', 25)}</div></div>`
}

function card(module: typeof modules[number]) {
  const available = module.lessons.length > 0
  const completed = countComplete(module.lessons)
  return `<a class="module-card" href="${moduleHref(module.id)}">
    <div class="card-top"><span class="tile tile-${(module.number - 1) % 4}">${icon(moduleIcons[(module.number - 1) % moduleIcons.length], 23)}</span>
    <span class="tag ${available ? 'available' : ''}">${available ? (completed === module.lessons.length ? 'Completed' : 'Available') : 'Planned'}</span></div>
    <div class="module-number">Module ${String(module.number).padStart(2, '0')}</div>
    <h3>${escape(module.title)}</h3>
    <div class="card-bottom"><span>${available ? `${module.lessons.length} lesson${module.lessons.length === 1 ? '' : 's'}` : `${module.topics.length} planned topics`}</span>${icon('chevron', 17)}</div>
  </a>`
}

function dashboard() {
  const resume = lessons.find(lesson => lesson.id === progress.last)
    ?? lessons.find(lesson => !progress.completed.includes(lesson.id)) ?? lessons[0]
  return `<section class="hero"><div class="hero-copy"><span class="hero-label">${icon('layers', 16)} Your cloud learning path</span>
    <h1>Build your cloud<br class="desktop-break"> foundations.</h1>
    <p>Learn how cloud systems work through guided lessons, interactive examples, and hands-on practice.</p>
    <a class="button hero-button" href="${lessonHref(resume.id)}">${icon('book', 18)} ${progress.last ? 'Continue learning' : 'Start learning'}</a></div>${heroArt()}</section>
    <section class="stats" aria-label="Course at a glance">
      <div><span class="tile tile-0">${icon('map')}</span><span><strong>${modules.length}</strong><small>Roadmap modules</small></span></div>
      <div><span class="tile tile-1">${icon('book')}</span><span><strong>${lessons.length}</strong><small>Available lessons</small></span></div>
      <div><span class="tile tile-2">${icon('check')}</span><span><strong>${countComplete(lessons)} / ${lessons.length}</strong><small>Lessons completed</small></span></div>
    </section>
    <section class="roadmap" id="roadmap"><div class="section-title"><div><h2>Course roadmap</h2><p>Follow the modules in order or revisit a topic.</p></div>
      <div class="filters" aria-label="Filter modules"><button data-filter="all" aria-pressed="true">All modules</button><button data-filter="available" aria-pressed="false">Available</button></div></div>
      <div class="module-grid" id="module-grid">${modules.map(card).join('')}</div>
    </section>`
}

function modulePage(module: typeof modules[number]) {
  return `<nav class="crumb" aria-label="Breadcrumb"><a href="#/">Course roadmap</a>${icon('chevron', 15)}<span>${escape(module.title)}</span></nav>
    <section class="page-intro"><span class="tile tile-${(module.number - 1) % 4}">${icon(moduleIcons[(module.number - 1) % moduleIcons.length], 25)}</span><p class="module-number">Module ${String(module.number).padStart(2, '0')}</p><h1>${escape(module.title)}</h1>
    <p>${module.lessons.length ? `${countComplete(module.lessons)} of ${module.lessons.length} lessons complete` : 'This module is on the course roadmap. Lessons will be added when its material is ready.'}</p></section>
    <section class="panel"><h2>${module.lessons.length ? 'Lessons' : 'Planned topics'}</h2><ol class="lesson-list">
    ${module.lessons.length ? module.lessons.map(lesson => `<li><a href="${lessonHref(lesson.id)}"><span>${escape(lesson.title)}</span><span class="row-status">${progress.completed.includes(lesson.id) ? 'Completed' : 'Open lesson'} ${icon('chevron', 16)}</span></a></li>`).join('') : module.topics.map(topic => `<li>${escape(topic)}</li>`).join('')}
    </ol></section>${module.labs.length && !module.lessons.length ? `<section class="panel lab-plan"><h2>Planned labs</h2><ul class="lesson-list">${module.labs.map(lab => `<li>${escape(lab)}</li>`).join('')}</ul></section>` : ''}`
}

function lessonPage(lesson: typeof lessons[number]) {
  const complete = progress.completed.includes(lesson.id)
  const figure = diagrams[lesson.id]
  const next = lessons[lessons.indexOf(lesson) + 1]
  return `<nav class="crumb" aria-label="Breadcrumb"><a href="#/">Course roadmap</a>${icon('chevron', 15)}<a href="${moduleHref(lesson.module.id)}">${escape(lesson.module.title)}</a></nav>
    <div class="lesson-layout"><article>
    <section class="page-intro"><p class="module-number">${escape(lesson.module.title)}</p><h1>${escape(lesson.title)}</h1><p>${escape(lesson.intro)}</p></section>
    <div class="panel lesson-body">${lesson.detail ? `<section class="lesson-objectives"><h2>Learning objectives</h2><ul>${lesson.detail.objectives.map(objective => `<li>${escape(objective)}</li>`).join('')}</ul></section>` : ''}${lesson.sections.map(([title, copy], index) => `<section class="lesson-section" id="section-${index}"><h2>${escape(title)}</h2><p>${escape(copy)}</p></section>`).join('')}
    ${lesson.id === 'introduction-to-computing' ? '<figure class="technical-figure hardware-illustration"><img src="/illustrations/computer-board.svg" width="720" height="360" loading="lazy" alt="A circuit board with a CPU, two RAM modules, an SSD, and a network interface connected by traces"><figcaption>Conceptual layout of the components that process, hold, and transmit data.</figcaption></figure>' : ''}
    ${figure ? diagram(figure) : ''}
    ${lesson.detail ? '<section class="explorer" id="explorer"></section>' : ''}
    ${lesson.activity ? '<section class="activity" id="activity"></section>' : ''}
    <section class="lesson-section" id="knowledge"><h2>Knowledge check</h2><form id="quiz">
    ${lesson.practice.map((item, index) => `<fieldset><legend>${escape(item.prompt)}</legend>
    ${item.options.map((option, value) => `<label class="choice"><input type="radio" name="question-${index}" value="${value}" required> ${escape(option)}</label>`).join('')}<p class="feedback" aria-live="polite"></p></fieldset>`).join('')}
    <div class="actions"><button class="button primary">Check answers</button><button type="reset" class="button">Reset quiz</button></div><p role="status" id="score"></p></form></section>
    ${lesson.source || lesson.detail?.references?.length ? `<section class="reading"><h2>Further reading</h2><ul>${[...(lesson.source ? [lesson.source] : []), ...(lesson.detail?.references ?? [])].map(([label, url]) => `<li><a href="${escape(url)}">${escape(label)}</a></li>`).join('')}</ul></section>` : ''}
    <div class="lesson-footer"><button id="complete" aria-pressed="${complete}" class="button primary">${icon('check', 18)} ${complete ? 'Completed' : 'Mark complete'}</button>
    ${next ? `<a class="button" href="${lessonHref(next.id)}">Next lesson</a>` : `<a class="button" href="${moduleHref(lesson.module.id)}">Back to module</a>`}</div></div></article>
    <aside class="panel contents"><h2>On this page</h2>${lesson.sections.map(([title], index) => `<button data-section="section-${index}">${escape(title)}</button>`).join('')}
    ${lesson.detail ? '<button data-section="explorer">Explore an example</button>' : ''}
    ${lesson.activity ? '<button data-section="activity">Interactive practice</button>' : ''}<button data-section="knowledge">Knowledge check</button></aside></div>`
}

function progressPage() {
  return `<section class="page-intro"><h1>My progress</h1><p>Saved in this browser.</p></section>
  <section class="panel"><h2>${countComplete(lessons)} of ${lessons.length} lessons complete</h2><progress max="${lessons.length}" value="${countComplete(lessons)}" aria-label="Lessons complete"></progress>
  <ul class="lesson-list">${lessons.map(lesson => `<li><a href="${lessonHref(lesson.id)}">${escape(lesson.title)}<span class="row-status">${progress.completed.includes(lesson.id) ? 'Completed' : 'To do'}</span></a></li>`).join('')}</ul></section>`
}

function bindLesson(lesson: typeof lessons[number]) {
  if (lesson.detail) mountExplorer(document.querySelector('#explorer')!, lesson.id, lesson.detail.explorer)
  if (lesson.activity) mountActivity(document.querySelector('#activity')!, lesson.activity)
  const quiz = document.querySelector<HTMLFormElement>('#quiz')!
  quiz.onsubmit = event => {
    event.preventDefault()
    const answers = new FormData(quiz)
    let correct = 0
    const feedback = quiz.querySelectorAll('.feedback')
    lesson.practice.forEach((question, index) => {
      const match = Number(answers.get(`question-${index}`)) === question.correct
      if (match) correct++
      feedback[index].textContent = `${match ? 'Correct.' : 'Review.'} ${question.feedback}`
    })
    quiz.querySelector('#score')!.textContent = `${correct} of ${lesson.practice.length} correct`
  }
  quiz.onreset = () => quiz.querySelectorAll('.feedback, #score').forEach(item => { item.textContent = '' })
  const complete = document.querySelector<HTMLButtonElement>('#complete')!
  complete.onclick = () => {
    const wasComplete = progress.completed.includes(lesson.id)
    progress.completed = wasComplete ? progress.completed.filter(id => id !== lesson.id) : [...progress.completed, lesson.id]
    save()
    complete.setAttribute('aria-pressed', String(!wasComplete))
    complete.innerHTML = `${icon('check', 18)} ${wasComplete ? 'Mark complete' : 'Completed'}`
    document.querySelector('#sidebar-progress')!.textContent = `${countComplete(lessons)} of ${lessons.length} lessons complete`
  }
  document.querySelectorAll<HTMLButtonElement>('[data-section]').forEach(button => {
    button.onclick = () => {
      const section = document.getElementById(button.dataset.section!)
      if (section) {
        section.tabIndex = -1
        section.focus({ preventScroll: true })
        section.scrollIntoView()
      }
    }
  })
}

function bindSearch() {
  const field = document.querySelector<HTMLInputElement>('#search')!
  const results = document.querySelector<HTMLElement>('#search-results')!
  field.oninput = () => {
    const query = field.value.trim().toLowerCase()
    results.hidden = query.length === 0
    if (!query) {
      results.innerHTML = ''
      return
    }
    const matches = [
      ...modules.filter(module => [module.title, ...module.topics].some(topic => topic.toLowerCase().includes(query))).map(module => [module.title, moduleHref(module.id), 'Module']),
      ...lessons.filter(lesson => [lesson.title, ...lesson.sections.map(([title]) => title)].some(title => title.toLowerCase().includes(query))).map(lesson => [lesson.title, lessonHref(lesson.id), 'Lesson'])
    ].slice(0, 10)
    results.innerHTML = matches.length > 0 ? matches.map(([title, url, kind]) => `<a href="${url}">${escape(title)} <small>${kind}</small></a>`).join('') : '<p>No matching modules or lessons.</p>'
  }
  field.onkeydown = event => {
    if (event.key === 'Escape') { field.value = ''; results.hidden = true }
    if (event.key === 'Enter') results.querySelector('a')?.click()
  }
  results.onclick = () => { field.value = ''; results.hidden = true }
  document.onpointerdown = event => { if (!(event.target as HTMLElement).closest('.search')) results.hidden = true }
}

function render(focus = false) {
  const [route, id] = location.hash.replace(/^#\/?/, '').split('/')
  const lesson = route === 'lesson' ? lessons.find(item => item.id === id) : undefined
  const module = route === 'module' ? modules.find(item => item.id === id) : lesson?.module
  if (lesson) { progress.last = lesson.id; save() }
  const main = lesson ? lessonPage(lesson) : module ? modulePage(module) : route === 'progress' ? progressPage() : dashboard()
  document.title = `${lesson?.title ?? module?.title ?? (route === 'progress' ? 'My progress' : 'Course roadmap')} | Cloudfield`
  root.innerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <aside class="sidebar"><a class="brand" href="#/"><span>${icon('cloud', 25)}</span>Cloudfield</a>
      <nav aria-label="Main navigation"><p class="nav-caption">Learning</p>
        <a href="#/" ${route !== 'progress' ? 'aria-current="page"' : ''}>${icon('map')} Course roadmap</a>
        <a href="#/progress" ${route === 'progress' ? 'aria-current="page"' : ''}>${icon('chart')} My progress</a>
        <p class="nav-caption">Available modules</p>
        ${modules.filter(item => item.lessons.length > 0).map((item, index) => `<a href="${moduleHref(item.id)}" ${module?.id === item.id ? 'class="selected"' : ''}>${icon(moduleIcons[index])} ${escape(item.title)}</a>`).join('')}
      </nav><div class="sidebar-foot">${icon('check', 16)} <span id="sidebar-progress">${countComplete(lessons)} of ${lessons.length} lessons complete</span></div>
    </aside>
    <div class="workspace"><header class="topbar"><a class="mobile-brand" href="#/">${icon('cloud')} Cloudfield</a><span class="top-title">Learning platform</span>
      <div class="header-tools"><a href="#/progress" class="icon-button mobile-progress" aria-label="My progress">${icon('chart')}</a><div class="search">${icon('search', 18)}<input id="search" type="search" aria-label="Search the course" placeholder="Search course"><div id="search-results" hidden></div></div>
      <button id="theme" class="icon-button" aria-label="Switch color theme" title="Switch color theme">${icon(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon')}</button></div></header>
      <main class="main" id="main" tabindex="-1">${main}</main><footer class="site-footer">Cloudfield <span>Independent cloud learning</span></footer>
    </div>`
  root.querySelector<HTMLAnchorElement>('.skip')!.onclick = event => {
    event.preventDefault()
    document.querySelector<HTMLElement>('#main')!.focus()
  }
  const theme = root.querySelector<HTMLButtonElement>('#theme')!
  theme.onclick = () => {
    const value = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = value
    theme.innerHTML = icon(value === 'dark' ? 'sun' : 'moon')
    try { localStorage.setItem('cloudfield.theme', value) } catch { /* The theme still applies for this session. */ }
  }
  root.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(button => {
    button.onclick = () => {
      const available = button.dataset.filter === 'available'
      root.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)))
      document.querySelector('#module-grid')!.innerHTML = (available ? modules.filter(item => item.lessons.length > 0) : modules).map(card).join('')
    }
  })
  bindSearch()
  if (lesson) bindLesson(lesson)
  if (focus) {
    window.scrollTo(0, 0)
    root.querySelector<HTMLElement>('#main')!.focus({ preventScroll: true })
  }
}

window.addEventListener('hashchange', () => render(true))
render()
