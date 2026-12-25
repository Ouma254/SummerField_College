
export interface Programme {
  id: string
  title: string
  slug: string
  category: string
  description: string
  icon: string
}

export const programmes: Programme[] = [
  {
    id: '01',
    title: 'Information Technology',
    slug: 'information-technology',
    category: 'ict',
    description:
      'Develop essential digital skills in computing, information systems and modern technology.',
    icon: 'monitor',
  },
  {
    id: '02',
    title: 'Computer Hardware',
    slug: 'computer-hardware',
    category: 'ict',
    description:
      'Explore computer components, hardware maintenance, troubleshooting and technical support.',
    icon: 'cpu',
  },
  {
    id: '03',
    title: 'Computer Networking',
    slug: 'computer-networking',
    category: 'ict',
    description:
      'Learn networking fundamentals, infrastructure, connectivity and network administration.',
    icon: 'network',
  },
  {
    id: '04',
    title: 'Software Engineering',
    slug: 'software-engineering',
    category: 'ict',
    description:
      'Build programming, software development and problem-solving skills for the digital world.',
    icon: 'code',
  },
  {
    id: '05',
    title: 'Project Management',
    slug: 'project-management',
    category: 'professional',
    description:
      'Develop skills in planning, coordinating, executing and managing projects.',
    icon: 'clipboard-list',
  },
  {
    id: '06',
    title: 'Business Administration',
    slug: 'business-administration',
    category: 'business',
    description:
      'Build foundational knowledge in business operations, administration and management.',
    icon: 'briefcase-business',
  },
  {
    id: '07',
    title: 'Language Proficiency',
    slug: 'language-proficiency',
    category: 'professional',
    description:
      'Strengthen communication, language comprehension and professional expression.',
    icon: 'languages',
  },
]
