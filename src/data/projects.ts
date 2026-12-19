import kaerutypeImage from '../assets/kaerutype.png';
import goiImage from '../assets/goi.png';

export interface ProjectLink {
  label: string;
  href: string;
  /** Icon shown before the label. */
  icon?: 'play' | 'code';
}

export interface ProjectImage {
  /** Import the file from src/assets so Astro can optimize it. */
  src: ImageMetadata;
  alt: string;
}

export interface Project {
  name: string;
  /** What kind of project it is, e.g. "Web app" or "Backend API". */
  kind: string;
  /** Optional note on where the name comes from. */
  nameNote?: string;
  summary: string;
  status: string;
  /** Heading for the feature list, e.g. "Features" or "Planned". */
  featuresLabel: string;
  features: string[];
  stack: string[];
  links: ProjectLink[];
  /** Screenshot shown at the top of the card. A placeholder shows until it is set. */
  image?: ProjectImage;
}

export const projects: Project[] = [
  {
    name: 'KaeruType',
    kind: 'Web app',
    nameNote: 'kaeru (カエル) is Japanese for frog',
    summary:
      'A minimalist typing game for Japanese vocabulary. Type the reading of each word and get your speed and accuracy at the end of the round.',
    status: 'Public beta · v0.1.0',
    featuresLabel: 'Features',
    features: [
      'Timed rounds with romaji input',
      'Results with WPM, accuracy, and completed words',
      'Deployed on Cloudflare Workers with product analytics',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'Vitest',
      'Cloudflare Workers',
    ],
    links: [
      { label: 'Play', href: 'https://kaerutype.com', icon: 'play' },
      {
        label: 'Source',
        href: 'https://github.com/surla/kaerutype',
        icon: 'code',
      },
    ],
    image: {
      src: kaerutypeImage,
      alt: 'KaeruType round in progress, showing the word 傘 with its reading かさ and a 30 second timer',
    },
  },
  {
    name: 'Goi',
    kind: 'Backend API',
    nameNote: 'goi (語彙) is Japanese for vocabulary',
    summary:
      'An HTTP API that serves Japanese vocabulary with kana, kanji, romaji, and definitions. Built as the data layer for KaeruType.',
    status: 'In development · v0.1.0',
    featuresLabel: 'Planned',
    features: [
      'Seeded random selection with count and exclude list',
      'Filtering by level and category',
      'Interactive OpenAPI docs',
    ],
    stack: ['Node.js', 'TypeScript', 'Fastify', 'Vitest'],
    links: [
      { label: 'Source', href: 'https://github.com/surla/goi', icon: 'code' },
    ],
    image: {
      src: goiImage,
      alt: 'Example Goi API request for two random N5 words and its JSON response',
    },
  },
];
