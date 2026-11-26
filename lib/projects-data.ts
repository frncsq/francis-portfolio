export type ProjectTechnologyGroup = 'Frontend' | 'Backend' | 'Database' | 'Deployment';

export interface ProjectTechnology {
  name: string;
  group: ProjectTechnologyGroup;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  screenshots: string[];
  features: string[];
  technologies: ProjectTechnology[];
  contributions: string[];
  purpose?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'AgParada Mobile Application',
    description:
      'A mobile application that helps users find parking spots and provides real-time information about parking availability.',
    category: 'Mobile Application',
    thumbnail: '/projects/parkwise.png',
    screenshots: [],
    features: ['Find parking spots', 'Real-time parking availability'],
    technologies: [
      { name: 'React Native', group: 'Frontend' },
      { name: 'Node.js', group: 'Backend' },
      { name: 'Express', group: 'Backend' },
      { name: 'PostgreSQL', group: 'Database' },
    ],
    contributions: [],
  },
  {
    id: 2,
    title: 'KainGo Web Application',
    description:
      'A web application that helps users order food from different restaurants and provides real-time information about food availability.',
    category: 'Web Application',
    thumbnail: '/projects/bite.png',
    screenshots: [],
    features: ['Order food from restaurants', 'Real-time food availability'],
    technologies: [
      { name: 'React Native', group: 'Frontend' },
      { name: 'Node.js', group: 'Backend' },
      { name: 'Express', group: 'Backend' },
      { name: 'PostgreSQL', group: 'Database' },
    ],
    contributions: [],
  },
  {
    id: 3,
    title: "Carlo's Bamboo Crafts, Furniture & Furnishings Website",
    description: "An e-commerce website for Carlo's Bamboo Crafts, Furniture & Furnishings.",
    category: 'E-commerce',
    thumbnail: '/projects/carlos.png',
    screenshots: [],
    features: [],
    technologies: [
      { name: 'React', group: 'Frontend' },
      { name: 'Node.js', group: 'Backend' },
      { name: 'PostgreSQL', group: 'Database' },
    ],
    contributions: [],
  },
  {
    id: 4,
    title: 'StudyForge',
    description: 'A portfolio project named StudyForge.',
    category: 'Project',
    thumbnail: '/projects/studyforge.jpg',
    screenshots: [
      '/projects/studyforge/Screenshot%202026-11-26%20222322.png',
      '/projects/studyforge/Screenshot%202026-11-26%20222524.png',
      '/projects/studyforge/Screenshot%202026-11-26%20222620.png',
      '/projects/studyforge/Screenshot%202026-11-26%20222646.png',
      '/projects/studyforge/Screenshot%202026-11-26%20222728.png',
      '/projects/studyforge/Screenshot%202026-11-26%20222746.png',
      '/projects/studyforge/Screenshot%202026-11-26%20222833.png',
    ],
    features: [],
    technologies: [],
    contributions: [],
  },
  {
    id: 5,
    title: 'MediTrack',
    description: 'A medicine tracker and scheduler.',
    category: 'Healthcare',
    thumbnail: '/projects/meditrack.jpg',
    screenshots: [],
    features: ['Medicine tracking', 'Medication scheduling'],
    technologies: [],
    contributions: [],
  },
];
