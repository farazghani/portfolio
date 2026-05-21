import './style.css'

type ResumeEntry = {
  role: string
  company: string
  period: string
  summary: string
  bullets: string[]
}

type ProjectEntry = {
  name: string
  stack: string[]
  links?: Array<{ label: string; href: string }>
}

type GitHubPr = {
  number: number
  title: string
  repo: string
  state: string
  eventVerb: string
  updatedAt: string
  url: string
}

type BlogEntry = {
  title: string
  tag: string
  date: string
  readTime: string
  summary: string
}

type View = 'resume' | 'blogs'
type Theme = 'light' | 'dark'

const contact = {
  phone: '704-276-9469',
  email: 'farazghani01@gmail.com',
  linkedin: 'linkedin.com/in/faraz-ghani',
  github: 'github.com/farazghani',
}

const resumeSummary =
  'Full stack engineer focused on AI-enabled systems, backend architecture, and clean UI delivery. I like shipping work that reads well, performs well, and stays easy to extend.'

const resumeHighlights = [
  'B.Tech CSE - AI & ML, University of Petroleum and Energy Studies',
  'Full Stack AI Intern at IBM',
  'Backend Developer Intern at Readrush',
  'Open source contributor to stdlib',
]

const experience: ResumeEntry[] = [
  {
    role: 'Full Stack AI Intern',
    company: 'IBM · Remote',
    period: 'Jun 2025 - Aug 2025',
    summary:
      'Built an NER system for structured data extraction from unstructured documents with a practical stack that tied AI, APIs, and a modern frontend together.',
    bullets: [
      'Engineered the workflow with Python, FastAPI, React, spaCy, BERT-based models, and MongoDB.',
      'Designed the system to capture and automate extraction from noisy input documents without brittle manual steps.',
      'Kept the integration surface simple so the project could be demonstrated, extended, and reused quickly.',
    ],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Readrush · London, UK (Remote)',
    period: 'Jan 2025 - Jun 2025',
    summary:
      'Built and tuned a secure backend platform with authentication, caching, and database optimizations for faster reads and lower load.',
    bullets: [
      'Architected a Node.js/Express + Firebase backend with JWT auth, RBAC, and secure session handling.',
      'Optimized PostgreSQL schema and indexes to improve response times by 35 percent.',
      'Added Redis caching to cut database load by 50 percent and keep reads under 100 ms.',
    ],
  },
]

const projects: ProjectEntry[] = [
  {
    name: 'Finance Dashboard',
    stack: ['Python', 'FastAPI', 'Pydantic', 'SQLite3'],
    links: [
      { label: 'GitHub', href: 'https://github.com/farazghani' },
    ],
  },
  {
    name: 'Nakshatra AI',
    stack: ['Next.js', 'TypeScript', 'OpenRouter', 'REACT-LOOP agent', 'GenAI'],
    links: [
      { label: 'Live', href: 'https://nakshatra-seven.vercel.app/' },
      { label: 'GitHub', href: '#' },
    ],
  },
  {
    name: 'E-Commerce Backend Platform',
    stack: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    links: [
      { label: 'GitHub', href: 'https://github.com/farazghani/argania-backend' },
    ],
  },
  {
    name: 'Task Manager',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Task flows'],
    links: [
      { label: 'Live', href: 'https://taskmanager-fe-six.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/farazghani/taskmanager-fe' },
    ],
  },
]


const repoNameFromUrl = (repoUrl: string) => repoUrl.split('/').slice(-1)[0] ?? 'repo'

let pullRequests: GitHubPr[] = []
let prState: 'idle' | 'loading' | 'ready' | 'error' = 'idle'
let prError = ''

const blogs: BlogEntry[] = [
  {
    title: 'How I turn backend projects into portfolio pieces that are easy to scan',
    tag: 'Career notes',
    date: 'May 2026',
    readTime: '4 min read',
    summary: 'A practical breakdown of how I present architecture, impact, and technology without overwhelming the reader.',
  },
  {
    title: 'Designing dashboards that feel calm instead of crowded',
    tag: 'Frontend craft',
    date: 'April 2026',
    readTime: '6 min read',
    summary: 'Notes on spacing, hierarchy, and the visual rules that keep content-heavy screens readable.',
  },
  {
    title: 'What changed after I started writing more about my builds',
    tag: 'Writing',
    date: 'March 2026',
    readTime: '5 min read',
    summary: 'A short reflection on how writing forces clearer decisions about product structure and tradeoffs.',
  },
  {
    title: 'A simple framework for posting project updates weekly',
    tag: 'Process',
    date: 'February 2026',
    readTime: '3 min read',
    summary: 'A lightweight rhythm for capturing progress, lessons learned, and future follow-up ideas.',
  },
  {
    title: 'Why I prefer readable implementation over clever shortcuts',
    tag: 'Engineering',
    date: 'January 2026',
    readTime: '4 min read',
    summary: 'Why maintainable code and clear interfaces usually outperform one-off elegance in real projects.',
  },
]

const avatarMoods = [
  { label: 'Working', cue: 'Shipping on the laptop', pose: 'working', emoji: '🧑‍💻' },
  { label: 'Focused', cue: 'Tuning the last detail', pose: 'focus', emoji: '💻' },
  { label: 'Thinking', cue: 'Planning the next move', pose: 'think', emoji: '🤔' },
  { label: 'Debugging', cue: 'Clearing the bugs', pose: 'debug', emoji: '🛠️' },
] as const

const viewFromHash = (): View => (location.hash === '#blogs' ? 'blogs' : 'resume')

const themeFromStorage = (): Theme => {
  const stored = localStorage.getItem('portfolio-theme')
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

let currentView: View = viewFromHash()
let theme: Theme = themeFromStorage()
let avatarMoodIndex = 0

const renderChips = (items: string[]) => items.map((item) => `<li>${item}</li>`).join('')

const renderIcon = (name: 'phone' | 'mail' | 'linkedin' | 'github') => {
  if (name === 'phone') {
    return `
      <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.6 3.2h2.9c.5 0 .9.3 1 .8l.9 3.8c.1.4 0 .8-.3 1.1l-1.7 1.7a14.7 14.7 0 0 0 6.1 6.1l1.7-1.7c.3-.3.7-.4 1.1-.3l3.8.9c.5.1.8.5.8 1v2.9c0 .7-.4 1.2-1 1.4-1.6.5-3.3.4-5-.2-4.1-1.4-7.9-5.2-9.3-9.3-.6-1.7-.7-3.4-.2-5 .2-.6.7-1 1.4-1Z"/>
      </svg>
    `
  }

  if (name === 'mail') {
    return `
      <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 20 18.5H4A1.5 1.5 0 0 1 2.5 17V7A1.5 1.5 0 0 1 4 5.5Zm0 2v.2l8 5.1 8-5.1v-.2H4Zm16 8.5V9.9l-7.5 4.8a1 1 0 0 1-1.1 0L4 9.9V16h16Z"/>
      </svg>
    `
  }

  if (name === 'linkedin') {
    return `
      <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.94 8.5V19H3.47V8.5h3.47Zm.22-3.25a2.02 2.02 0 1 1-4.03 0 2.02 2.02 0 0 1 4.03 0ZM20.5 19h-3.47v-5.08c0-1.21-.03-2.77-1.69-2.77-1.69 0-1.95 1.32-1.95 2.68V19H9.92V8.5h3.33v1.43h.05c.46-.86 1.59-1.76 3.26-1.76 3.49 0 4.14 2.3 4.14 5.28V19Z"/>
      </svg>
    `
  }

  return `
    <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.05c-3.22.7-3.9-1.38-3.9-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.77.41-1.27.75-1.56-2.57-.29-5.27-1.29-5.27-5.75 0-1.27.45-2.31 1.2-3.12-.12-.29-.52-1.48.11-3.08 0 0 .98-.31 3.2 1.19a11.04 11.04 0 0 1 5.83 0c2.22-1.5 3.2-1.19 3.2-1.19.63 1.6.23 2.79.11 3.08.75.81 1.2 1.85 1.2 3.12 0 4.47-2.71 5.45-5.29 5.74.42.37.8 1.1.8 2.22v3.29c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/>
    </svg>
  `
}

const renderExperience = (item: ResumeEntry) => `
  <article class="timeline-row">
    <div class="timeline-meta">
      <p class="timeline-company">${item.company}</p>
      <p class="timeline-period">${item.period}</p>
    </div>
    <div class="timeline-body">
      <h3>${item.role}</h3>
      <p class="timeline-summary">${item.summary}</p>
      <ul class="bullet-list">
        ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join('')}
      </ul>
    </div>
  </article>
`

const renderProject = (project: ProjectEntry) => `
  <article class="project-slide">
    <div class="project-slide-top">
      <div>
        <h3>${project.name}</h3>
      </div>
    </div>
    <div class="project-tags">
      ${renderChips(project.stack)}
    </div>
    <div class="project-links">
      ${project.links?.map((link) => {
        const kind = link.label.toLowerCase()
        return `<a class="project-link ${kind === 'live' ? 'project-link-live' : 'project-link-github'}" href="${link.href}" target="${link.href === '#' ? '_self' : '_blank'}" rel="noreferrer"><span class="project-link-dot"></span><span>${link.label}</span></a>`
      }).join('') ?? ''}
    </div>
  </article>
`

const renderBlog = (post: BlogEntry) => `
  <div class="blog-line">
    <div class="blog-line-meta">
      <p class="blog-tag">${post.tag}</p>
      <p class="blog-meta">${post.date} · ${post.readTime}</p>
    </div>
    <div class="blog-line-body">
      <h3>${post.title}</h3>
      <p class="blog-summary">${post.summary}</p>
    </div>
  </div>
`

const renderPr = (pr: GitHubPr) => `
  <article class="pr-row">
    <div class="pr-icon" aria-hidden="true">
      <span></span>
    </div>
    <div class="pr-body">
      <a class="pr-title" href="${pr.url}" target="_blank" rel="noreferrer">${pr.eventVerb} pull request #${pr.number} ${pr.title}</a>
      <p class="pr-meta-line">
        <span class="pr-repo">${pr.repo}</span>
        <span class="pr-bullet">${pr.eventVerb.toLowerCase()} on</span>
        <span>${pr.updatedAt}</span>
        <span class="pr-state pr-state-${pr.state}">${pr.state}</span>
      </p>
    </div>
  </article>
`

const renderAvatar = () => {
  const avatar = avatarMoods[avatarMoodIndex]
  return `
    <button class="emoji-avatar-shell" id="avatar-button" type="button" aria-label="Click to animate the avatar">
      <span class="emoji-avatar-stage" data-pose="${avatar.pose}">
        <span class="emoji-avatar-orbit emoji-avatar-orbit-one"></span>
        <span class="emoji-avatar-orbit emoji-avatar-orbit-two"></span>
        <span class="emoji-avatar-card">
          <span class="emoji-avatar-emoji" aria-hidden="true">${avatar.emoji}</span>
          <span class="emoji-avatar-laptop" aria-hidden="true">💻</span>
        </span>
      </span>
    </button>
  `
}

const renderThemeToggle = () => `
  <button class="theme-toggle" id="theme-toggle" type="button" aria-pressed="${theme === 'dark'}">
    <span class="theme-toggle-track">
      <span class="theme-toggle-thumb"></span>
    </span>
    <span class="theme-toggle-label">${theme === 'dark' ? 'Night mode' : 'Light mode'}</span>
  </button>
`

const renderNav = () => `
  <header class="topbar">
    <a class="brand" href="#resume" aria-label="Go to resume page">
      <span class="brand-mark">FG</span>
      <span class="brand-text">
        <strong>Faraz Ghani</strong>
        <span>Portfolio</span>
      </span>
    </a>
    <nav class="nav-links" aria-label="Primary">
      <a class="nav-link ${currentView === 'resume' ? 'active' : ''}" href="#resume">Resume</a>
      <a class="nav-link ${currentView === 'blogs' ? 'active' : ''}" href="#blogs">Blogs</a>
    </nav>
    <div class="topbar-actions">
      ${renderThemeToggle()}
      <a class="nav-cta" href="mailto:${contact.email}">Contact</a>
    </div>
  </header>
`

const renderHome = () => `
  <section class="page page-home">
    <section class="hero">
      <div class="hero-copy">
        <h1>Fullstack Developer</h1>
        <p class="hero-summary">${resumeSummary}</p>
        <div class="hero-highlights">
          ${resumeHighlights.map((item) => `<span>${item}</span>`).join('')}
        </div>
        <div class="hero-actions">
          <a class="primary-action" href="#projects">Projects</a>
          <a class="secondary-action" href="#experience">Work</a>
        </div>
        <div class="contact-row" aria-label="Contact details">
          <a class="contact-icon-link" href="tel:${contact.phone}" aria-label="Call Faraz">
            ${renderIcon('phone')}
          </a>
          <a class="contact-icon-link" href="mailto:${contact.email}" aria-label="Email Faraz">
            ${renderIcon('mail')}
          </a>
          <a class="contact-icon-link" href="https://${contact.linkedin}" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            ${renderIcon('linkedin')}
          </a>
          <a class="contact-icon-link" href="https://${contact.github}" target="_blank" rel="noreferrer" aria-label="GitHub profile">
            ${renderIcon('github')}
          </a>
        </div>
      </div>
      <aside class="hero-art">
        ${renderAvatar()}
      </aside>
    </section>

    <section class="section-stream">
      <div class="section-label">
        <h2>UPES</h2>
        <p>B.Tech CSE, AI & ML, 2022 - 2026.</p>
      </div>
    </section>

    <section class="section-block" id="experience">
      <div class="timeline-list">
        ${experience.map(renderExperience).join('')}
      </div>
    </section>

    <section class="section-block" id="projects">
      <div class="section-heading">
        <h2>Projects</h2>
      </div>
      <div class="project-rail" aria-label="Projects">
        ${projects.map(renderProject).join('')}
      </div>
    </section>

    <section class="section-block">
      <div class="pr-panel">
        <div class="pr-panel-head">
          <h2>Contribution activity</h2>
          <span>${prState === 'loading' ? 'Loading...' : pullRequests.length ? `${pullRequests.length} live items` : 'Live from GitHub'}</span>
        </div>
        <div class="pr-stream">
          ${
            prState === 'loading'
              ? '<div class="pr-empty">Loading live PRs from GitHub...</div>'
              : prState === 'error'
                ? `<div class="pr-empty">${prError || 'Unable to load GitHub PRs right now.'}</div>`
                : pullRequests.length
                  ? pullRequests.map(renderPr).join('')
                  : '<div class="pr-empty">No public PRs found yet.</div>'
          }
        </div>
      </div>
    </section>

  </section>
`

const renderBlogs = () => `
  <section class="page page-blogs">
    <section class="blog-stream">
      ${blogs.map(renderBlog).join('')}
    </section>
  </section>
`

const applyTheme = () => {
  document.documentElement.dataset.theme = theme
  localStorage.setItem('portfolio-theme', theme)
}

const render = () => {
  const app = document.querySelector<HTMLDivElement>('#app')
  if (!app) return

  currentView = viewFromHash()
  applyTheme()

  app.innerHTML = `
    <main class="portfolio-shell">
      ${renderNav()}
      ${currentView === 'resume' ? renderHome() : renderBlogs()}
    </main>
  `

  const avatarButton = document.querySelector<HTMLButtonElement>('#avatar-button')
  avatarButton?.addEventListener('click', () => {
    avatarMoodIndex = (avatarMoodIndex + 1) % avatarMoods.length
    render()
  })

  const themeToggle = document.querySelector<HTMLButtonElement>('#theme-toggle')
  themeToggle?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark'
    render()
  })
}

const loadPullRequests = async () => {
  prState = 'loading'
  render()
  try {
    const response = await fetch(
      'https://api.github.com/search/issues?q=author:farazghani+type:pr&sort=updated&order=desc&per_page=6',
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      },
    )

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`)
    }

    const data = (await response.json()) as {
      items?: Array<{
        number: number
        title: string
        html_url: string
        state: string
        repository_url: string
        updated_at: string
        pull_request?: {
          url: string
        }
      }>
    }

    const items = data.items ?? []
    const enriched = await Promise.all(
      items.slice(0, 6).map(async (item) => {
        const detailUrl = item.pull_request?.url
        let eventVerb = 'Opened'
        let stateLabel = item.state

        if (detailUrl) {
          try {
            const detailResponse = await fetch(detailUrl, {
              headers: {
                Accept: 'application/vnd.github+json',
              },
            })
            if (detailResponse.ok) {
              const detail = (await detailResponse.json()) as {
                merged_at?: string | null
                draft?: boolean
                state?: string
              }
              if (detail.merged_at) {
                eventVerb = 'Merged'
                stateLabel = 'merged'
              } else if (detail.state === 'open') {
                eventVerb = detail.draft ? 'Opened draft' : 'Opened'
                stateLabel = detail.draft ? 'draft' : 'open'
              } else if (detail.state === 'closed') {
                eventVerb = 'Closed'
                stateLabel = 'closed'
              }
            }
          } catch {
            // Fall back to the base search response if the detail fetch fails.
          }
        }

        return {
          number: item.number,
          title: item.title,
          repo: repoNameFromUrl(item.repository_url),
          state: stateLabel,
          eventVerb,
          updatedAt: new Date(item.updated_at).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
          url: item.html_url,
        }
      }),
    )

    pullRequests = enriched
    prState = 'ready'
  } catch (error) {
    prState = 'error'
    prError = error instanceof Error ? error.message : 'Failed to load GitHub PRs.'
  }

  render()
}

window.addEventListener('hashchange', render)

if (!location.hash) {
  history.replaceState(null, '', '#resume')
}

render()
void loadPullRequests()

window.setInterval(() => {
  void loadPullRequests()
}, 5 * 60 * 1000)
