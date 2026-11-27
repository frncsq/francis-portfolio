import { group } from "console";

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
    liveDemoUrl: 'https://agparada.vercel.app',
  },
  {
    id: 2,
    title: 'KainGo Web Application',
    description:
      'A web application that helps users order food from different restaurants and provides real-time information about food availability.',
    category: 'Web Application',
    thumbnail: '/projects/kaingo.png',
    screenshots: [],
    features: ['Order food from restaurants', 'Real-time food availability'],
    technologies: [
      { name: 'React Native', group: 'Frontend' },
      { name: 'Node.js', group: 'Backend' },
      { name: 'Express', group: 'Backend' },
      { name: 'PostgreSQL', group: 'Database' },
    ],
    contributions: [],
    liveDemoUrl: 'https://kaingo.vercel.app',
  },
  {
    id: 3,
    title: "Carlo's Bamboo Crafts, Furniture & Furnishings Website",
    description: "An e-commerce website for Carlo's Bamboo Crafts, Furniture & Furnishings.",
    category: 'E-commerce',
    thumbnail: '/projects/carlos.png',
    screenshots: [
      '/projects/carlos/919343393_2084747978897758_310271198264656861_n.png',
      '/projects/carlos/925442111_1182446494298290_593997102293123049_n.png',
      '/projects/carlos/926120766_2221153945488690_6552300676069371196_n.png',
      '/projects/carlos/926120766_2279858382642624_7159841196086706179_n.png',
      '/projects/carlos/930495496_2844912729314360_8604158694427894700_n.png',
      '/projects/carlos/930661916_1485877386834923_8782423844313887387_n.png',
      '/projects/carlos/931878638_1084626137922521_700960593076822164_n.png',
      '/projects/carlos/932505088_1663664525484338_686034442200651332_n.png',
      '/projects/carlos/933592944_3446317952222405_5807732634001784283_n.png',
    ],
    features: ['Fully responsive design', 'Product catalog', 'Shopping cart', 'Checkout process', 'Payment integration'],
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
    description: 'A web application for creating and managing study materials.',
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
    features: ['Create study materials', 'Manage study sessions'],
    technologies: [
      { name: 'React', group: 'Frontend' },
      { name: 'Node.js', group: 'Backend' },
      { name: 'PostgreSQL', group: 'Database' }
    ],
    contributions: [],
  },
  {
    id: 5,
    title: 'MediTrack',
    description: 'A medicine tracker and scheduler.',
    category: 'Healthcare',
    thumbnail: '/projects/meditrack.jpg',
    screenshots: [
      '/projects/meditrack/923904415_30238904145710143_4582845455053824117_n.png',
      '/projects/meditrack/926784053_2825903834473626_5326162424790552518_n.png',
      '/projects/meditrack/929815259_2541807656314900_5873446384428012574_n.png',
      '/projects/meditrack/929968535_1488724459861145_8652478769741700941_n.png',
      '/projects/meditrack/930141440_1954660945893162_5365090278581720419_n.png',
    ],
    features: ['Medicine tracking', 'Medication scheduling'],
    technologies: [
      { name: 'React', group: 'Frontend' },
      { name: 'Node.js', group: 'Backend' },
      { name: 'PostgreSQL', group: 'Database' },
    ],
    contributions: [],
  },
];
