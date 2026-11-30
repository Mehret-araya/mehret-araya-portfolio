import type { Certification, Education } from '../types/content'

export const education: Education[] = [
  {
    degree: 'B.Sc. Software Engineering',
    school: 'Addis Ababa University',
    start: '2024',
    end: '2029',
    expected: true,
  },
]

export const certifications: Partial<Certification>[] = [
  { name: 'Android Development', issuer: 'Udacity' },
  {
    name: '5 Million Coders',
    // TODO(Mehret): Confirm the issuer.
  },
  {
    // TODO(Mehret): Confirm the exact certificate name.
    issuer: 'W3Schools',
  },
]
