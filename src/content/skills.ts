import type { SkillGroup } from '../types/content'

export const skills: SkillGroup[] = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'HTML & CSS'],
  },
  { title: 'Backend', skills: ['Node.js', 'Express', 'FastAPI'] },
  {
    title: 'Databases',
    skills: ['MongoDB', 'Supabase', 'Firebase'],
    // TODO(Mehret): Confirm SQL and PostgreSQL.
  },
  {
    title: 'AI',
    // TODO(Mehret): Add the AI APIs and models used.
    skills: [],
  },
  {
    title: 'Languages',
    skills: ['JavaScript', 'Python', 'Java'],
    // TODO(Mehret): Confirm TypeScript.
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub'],
    // TODO(Mehret): Add confirmed tools from the CV.
  },
  // TODO(Mehret): Confirm whether to keep the Mobile group.
]
