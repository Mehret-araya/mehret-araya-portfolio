import type { Project } from '../types/content'

type ProjectDraft = Omit<Project, 'summary'> & Partial<Pick<Project, 'summary'>>

export const projects: ProjectDraft[] = [
  {
    slug: 'cross-language-agent',
    name: 'Cross-Language Agent',
    category: 'Backend',
    summary:
      'A Java-to-Python process bridge with mapped HTTP errors and 62 passing tests.',
    // TODO(Mehret): Add approved problem, role, challenge, and limitations details.
    built: [
      'Working Java↔Python process bridge',
      'HTTP errors mapped to consistent responses',
      '62 passing automated tests',
      'Documented limitations',
    ],
    // TODO(Mehret): Confirm frameworks and test tools from the project README.
    stack: ['Java', 'Python'],
    // TODO(Mehret): Add confirmed project links.
    links: {},
    // TODO(Mehret): Add the cover image and 2–4 approved screenshots with alt text.
    images: { gallery: [] },
    featured: true,
    order: 1,
  },
  {
    slug: 'ai-farmer-assistant',
    name: 'AI Farmer Assistant',
    category: 'AI',
    summary: 'An AI assistant for farmers with offline-first data capture.',
    // TODO(Mehret): Add case-study problem, role, challenge, and limitations.
    // TODO(Mehret): Add confirmed features and stack, including the AI API.
    built: [],
    stack: [],
    links: {
      github: 'https://github.com/Mehret-araya/AI-farmer-assistant',
      // TODO(Mehret): Add the live URL.
    },
    // TODO(Mehret): Add the cover image and 2–4 approved screenshots with alt text.
    images: { gallery: [] },
    featured: true,
    order: 2,
  },
  {
    slug: 'ai-resume-interview-coach',
    name: 'AI Resume & Interview Coach',
    category: 'AI',
    summary:
      'Parses PDF and DOCX resumes and coaches candidates for interviews.',
    // TODO(Mehret): Add case-study problem, role, challenge, and limitations.
    // TODO(Mehret): Add confirmed features and stack, including the AI API.
    built: [],
    stack: [],
    links: {
      github: 'https://github.com/Mehret-araya/ai-resume-interview-coach',
      // TODO(Mehret): Add the live URL.
    },
    // TODO(Mehret): Add the cover image and 2–4 approved screenshots with alt text.
    images: { gallery: [] },
    featured: false,
    order: 3,
  },
  {
    slug: 'uniclubs',
    name: 'UniClubs',
    category: 'Web',
    // TODO(Mehret): Add the approved summary and case-study details.
    // TODO(Mehret): Add confirmed features and stack.
    built: [],
    stack: [],
    // TODO(Mehret): Add confirmed GitHub and live URLs.
    links: {},
    // TODO(Mehret): Add the cover image and 2–4 approved screenshots with alt text.
    images: { gallery: [] },
    featured: false,
    order: 4,
  },
]
