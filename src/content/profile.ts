import type { Profile } from '../types/content'

export const profile: Omit<Profile, 'cvPath'> &
  Partial<Pick<Profile, 'cvPath'>> = {
  name: 'Mehret Araya',
  headline: 'Full-stack web developer (MERN) building AI-powered products',
  // TODO(Mehret): Approve this intro draft before publishing.
  intro:
    'Software Engineering student at Addis Ababa University with internship experience. I build and deploy full-stack web apps with React, Node.js and AI integrations.',
  email: 'mehretaraya499@gmail.com',
  // TODO(Mehret): Add the path to the current CV PDF.
  // TODO(Mehret): Add the approved profile photo path.
  available: true,
  socials: [
    { label: 'GitHub', href: 'https://github.com/Mehret-araya' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mehret-araya' },
    { label: 'Email', href: 'mailto:mehretaraya499@gmail.com' },
    { label: 'Instagram', href: 'https://www.instagram.com/mehret.ar/' },
    { label: 'X', href: 'https://x.com/mehret_ara68441' },
  ],
}
