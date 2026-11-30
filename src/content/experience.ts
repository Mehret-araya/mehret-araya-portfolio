import type { Experience } from '../types/content'

// Partial entries keep unconfirmed facts out of the content until Mehret confirms them.
export const experience: Partial<Experience>[] = [
  {
    role: 'Full-stack Developer Intern',
    company: 'SyntecxHub',
    type: 'Unpaid',
    location: 'Remote',
    start: '2026-06',
    end: '2026-08',
    // TODO(Mehret): Add confirmed internship contributions and technologies.
    bullets: [],
    // TODO(Mehret): Add confirmed tags and a link if available.
    tags: [],
  },
  {
    // TODO(Mehret): Confirm the role title and location.
    company: 'Swenetix Tech',
    type: 'Paid',
    start: '2026-06',
    end: '2026-07',
    // TODO(Mehret): Add a concrete contribution, technologies, and tags.
    bullets: [],
    tags: [],
  },
  {
    // TODO(Mehret): Confirm the role title and location.
    company: 'HH Consulting',
    type: 'Volunteer',
    start: '2026-05',
    end: '2026-05',
    bullets: [
      'Built and shipped the company website for a consulting firm with 30 years in business.',
    ],
    // TODO(Mehret): Confirm team size.
    // TODO(Mehret): Add confirmed technologies, tags, and a link if available.
    tags: [],
  },
  {
    // TODO(Mehret): Confirm the exact role title and location.
    company: 'Future Interns',
    type: 'Paid',
    start: '2025-05',
    end: '2025-06',
    bullets: ['Led the intern team building the Kids Hub and CRM websites.'],
    // TODO(Mehret): Confirm team size.
    // TODO(Mehret): Add confirmed technologies, tags, and a link if available.
    tags: [],
  },
  {
    role: 'Volunteer Teacher',
    type: 'Volunteer',
    // TODO(Mehret): Add the organization, dates, details, and location.
    // TODO(Mehret): Add confirmed tags and a link if available.
  },
]
