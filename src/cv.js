export const KEY = 'cv-builder-data'

export const SECTION_KEYS = [
  'about', 'education', 'work', 'organization',
  'certifications', 'skills', 'projects', 'other',
]

export const SECTION_LABELS = {
  about: 'About Me',
  education: 'Education',
  work: 'Work Experience',
  organization: 'Organizational Experience',
  certifications: 'Certifications',
  skills: 'Skills',
  projects: 'Projects',
  other: 'Other',
}

export const TEMPLATE_IDS = ['classic', 'modern', 'sidebar']

const ENTRY_FIELDS = {
  education: ['school', 'degree', 'dates', 'gpa', 'courses'],
  work: ['role', 'org', 'dates'],
  organization: ['role', 'org', 'dates'],
  certifications: ['title', 'issuer', 'date', 'url', 'credentialId'],
  projects: ['title', 'tagline'],
  other: ['title', 'date', 'body'],
}
const BULLET_SECTIONS = ['work', 'organization', 'projects']

const isStr = (v) => typeof v === 'string'
const isArr = (v) => Array.isArray(v)
const isObj = (v) => typeof v === 'object' && v !== null && !isArr(v)

export function emptyCV() {
  return {
    heading: { name: '', location: '', email: '', phone: '', links: [] },
    about: { enabled: true, text: '' },
    education: { enabled: true, entries: [] },
    work: { enabled: true, entries: [] },
    organization: { enabled: true, entries: [] },
    certifications: { enabled: true, entries: [] },
    skills: { enabled: true, groups: [] },
    projects: { enabled: true, entries: [] },
    other: { enabled: true, entries: [] },
    order: [...SECTION_KEYS],
  }
}

export function sampleCV() {
  return {
    heading: {
      name: 'Alex Morgan',
      location: 'Jakarta, Indonesia',
      email: 'alex.morgan@email.com',
      phone: '(021) 555-1234',
      links: [
        { label: 'linkedin.com/in/alexmorgan', url: 'https://linkedin.com/in/alexmorgan' },
        { label: 'github.com/alexmorgan', url: 'https://github.com/alexmorgan' },
      ],
    },
    about: {
      enabled: true,
      text: 'Computer Science graduate with experience in software engineering and data analysis. Skilled in Python, SQL, and web development, with hands-on project experience and a focus on building reliable, maintainable systems.',
    },
    education: {
      enabled: true,
      entries: [
        {
          school: 'Syiah Kuala University',
          degree: 'Bachelor of Science in Computer Science',
          dates: '2022 -- 2026',
          gpa: '3.77/4.00',
          courses: 'Software Engineering, Database Systems, Web Programming, Operating Systems, Computer Networks',
        },
      ],
    },
    work: {
      enabled: true,
      entries: [
        {
          role: 'Software Engineering Intern',
          org: 'Tech Company',
          dates: 'Jun 2025 -- Aug 2025',
          bullets: [
            'Built a monitoring dashboard used by 40+ engineers, cutting alert response time by half.',
            'Wrote integration tests covering core API endpoints and the CI pipeline.',
          ],
        },
        {
          role: 'Laboratory Assistant',
          org: 'Department of Informatics, Syiah Kuala University',
          dates: 'Aug 2024 -- Dec 2024',
          bullets: [
            'Taught database systems and data mining practical sessions to 30+ students.',
            'Prepared lab materials and evaluated student assignments.',
          ],
        },
      ],
    },
    organization: {
      enabled: true,
      entries: [
        {
          role: 'Public Relations Staff',
          org: 'Student Organization',
          dates: '2023',
          bullets: ['Secured sponsorships and media partnerships for campus events.'],
        },
      ],
    },
    certifications: {
      enabled: true,
      entries: [
        { title: 'Introduction to DevOps', issuer: 'IBM via Coursera', date: 'June 2026', url: '', credentialId: 'ABC123' },
        { title: 'Getting Started with Git and GitHub', issuer: 'IBM via Coursera', date: 'July 2026', url: '', credentialId: 'DEF456' },
      ],
    },
    skills: {
      enabled: true,
      groups: [
        { label: 'Languages', items: 'Python, SQL, JavaScript, Java' },
        { label: 'Technologies', items: 'Docker, Git, MySQL, React, Laravel' },
        { label: 'Concepts', items: 'Data Analysis, Web Development, OOP, Database Management' },
      ],
    },
    projects: {
      enabled: true,
      entries: [
        {
          title: 'HealthCheck',
          tagline: 'Skin disease detection via smartphone camera',
          bullets: [
            'Built a CNN image classifier with TensorFlow to detect skin conditions.',
            'Integrated the model into an Android app with user accounts for diagnosis history.',
          ],
        },
        {
          title: 'RainGauge',
          tagline: 'Rainfall telemetry dashboard',
          bullets: [
            'Developed a Streamlit dashboard for real-time hydrology monitoring.',
            'Normalized data from three sensor devices into a unified MongoDB database.',
          ],
        },
      ],
    },
    other: {
      enabled: true,
      entries: [
        {
          title: 'Top 20 Finalist, Datathon AI Impact Challenge',
          date: '2026',
          body: 'Ranked in the top 20 of 100+ teams nationwide with a machine learning food price forecasting system.',
        },
      ],
    },
    order: [...SECTION_KEYS],
  }
}

export function validateCVShape(v) {
  if (!isObj(v)) return false
  const h = v.heading
  if (!isObj(h) || !isStr(h.name) || !isStr(h.email) || !isStr(h.location) || !isStr(h.phone)) return false
  if (!isArr(h.links) || !h.links.every((l) => isObj(l) && isStr(l.label) && isStr(l.url))) return false

  for (const k of SECTION_KEYS) {
    const s = v[k]
    if (!isObj(s) || typeof s.enabled !== 'boolean') return false
  }
  if (!isStr(v.about.text)) return false

  for (const k of Object.keys(ENTRY_FIELDS)) {
    const entries = v[k].entries
    if (!isArr(entries) || !entries.every((e) => isObj(e))) return false
    for (const e of entries) {
      for (const f of ENTRY_FIELDS[k]) if (!isStr(e[f])) return false
      if (BULLET_SECTIONS.includes(k) && (!isArr(e.bullets) || !e.bullets.every(isStr))) return false
    }
  }
  if (!isArr(v.skills.groups) || !v.skills.groups.every((g) => isObj(g) && isStr(g.label) && isStr(g.items))) return false

  if (v.order !== undefined && (!isArr(v.order) || !v.order.every((k) => SECTION_KEYS.includes(k)))) return false
  return true
}

export function parseCV(json) {
  try {
    const data = JSON.parse(json)
    if (!validateCVShape(data)) return null
    const base = emptyCV()
    const merged = {
      ...base,
      heading: { ...base.heading, ...data.heading },
      order: isArr(data.order) && data.order.length ? data.order : base.order,
    }
    for (const k of SECTION_KEYS) {
      merged[k] = { ...base[k], ...data[k] }
    }
    return merged
  } catch {
    return null
  }
}

export function loadCV(storage) {
  const store = storage || globalThis.localStorage
  try {
    const raw = store && store.getItem(KEY)
    if (raw) {
      const parsed = parseCV(raw)
      if (parsed) return parsed
    }
  } catch {
    /* fall through to sample */
  }
  return sampleCV()
}

export function saveCV(cv, storage) {
  const store = storage || globalThis.localStorage
  try {
    if (store) store.setItem(KEY, JSON.stringify(cv))
  } catch {
    /* ignore quota / availability errors */
  }
}

export function moveIn(arr, from, delta) {
  const to = from + delta
  if (to < 0 || to >= arr.length) return arr
  const copy = [...arr]
  const [x] = copy.splice(from, 1)
  copy.splice(to, 0, x)
  return copy
}
