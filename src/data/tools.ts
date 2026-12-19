export interface ToolGroup {
  label: string;
  tools: string[];
}

/** The languages shown above the tool list. */
export const languages = ['TypeScript', 'JavaScript'];

/** Ordered from what users see to where it runs. */
export const toolGroups: ToolGroup[] = [
  {
    label: 'Frontend',
    tools: ['React', 'Vite', 'Tailwind CSS', 'Zustand'],
  },
  {
    label: 'Backend',
    tools: ['Node.js', 'Fastify'],
  },
  {
    label: 'Platform',
    tools: ['Cloudflare Workers', 'PostHog', 'pnpm'],
  },
  {
    label: 'Quality',
    tools: ['Vitest', 'ESLint', 'Prettier'],
  },
];
