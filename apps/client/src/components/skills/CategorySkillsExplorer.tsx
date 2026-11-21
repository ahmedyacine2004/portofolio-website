'use client';

import { useTranslation } from '@/hooks/use-translation';
import {
  ArrowUpRight,
  Boxes,
  Code2,
  Database,
  Palette,
  Search,
  Server,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

type SkillsCategory = 'frontend' | 'backend' | 'databases' | 'design' | 'devops-tools';

interface SkillEntry {
  id: string;
  name: string;
  category: string;
  summary: string;
  focus: string[];
  href?: string;
}

interface SkillsPageData {
  title: string;
  description: string;
  categories: Record<string, string>;
  skills: SkillEntry[];
}

const pages: Record<SkillsCategory, SkillsPageData> = {
  frontend: {
    title: 'Frontend skills',
    description: 'Tools for building accessible, responsive web apps.',
    categories: {
      core: 'Core',
      frameworks: 'Frameworks',
      ui: 'UI',
      tools: 'Tools',
    },
    skills: [
      {
        id: 'react',
        name: 'React',
        category: 'frameworks',
        summary: 'Build reusable interfaces with components and hooks.',
        focus: ['Component design', 'Hooks and state', 'Accessible interactions'],
        href: '/skills/frontend/react',
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        category: 'frameworks',
        summary: 'Create full-stack React apps with the App Router.',
        focus: ['App Router', 'Server and client components', 'Route handlers'],
        href: '/skills/frontend/nextjs',
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        category: 'core',
        summary: 'Keep application code clear with useful, strict types.',
        focus: ['Typed component props', 'Interfaces and generics', 'Safer refactors'],
        href: '/skills/frontend/typescript',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        category: 'core',
        summary: 'Use modern JavaScript to build interactive web features.',
        focus: ['Async code', 'Browser APIs', 'ES modules'],
      },
      {
        id: 'html-css',
        name: 'HTML & CSS',
        category: 'core',
        summary: 'Structure responsive pages with semantic markup.',
        focus: ['Semantic HTML', 'Responsive layouts', 'Accessibility'],
        href: '/skills/frontend/html-css',
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        category: 'ui',
        summary: 'Style consistent interfaces with utility classes.',
        focus: ['Responsive styling', 'Reusable design tokens', 'Dark mode'],
        href: '/skills/frontend/tailwind-css',
      },
      {
        id: 'shadcn',
        name: 'shadcn/ui',
        category: 'ui',
        summary: 'Build on accessible, customizable interface components.',
        focus: ['Reusable primitives', 'Keyboard support', 'Consistent UI'],
      },
      {
        id: 'state-data',
        name: 'Zustand & TanStack Query',
        category: 'tools',
        summary: 'Manage shared state and server data in React apps.',
        focus: ['Client state', 'Data fetching and caching', 'Loading and error states'],
      },
      {
        id: 'testing',
        name: 'ESLint & Jest',
        category: 'tools',
        summary: 'Catch issues early and test UI behavior.',
        focus: ['Code quality', 'Component tests', 'Reliable changes'],
      },
    ],
  },
  backend: {
    title: 'Backend skills',
    description: 'Tools for building APIs and backend services.',
    categories: {
      runtime: 'Runtime',
      frameworks: 'Frameworks',
      api: 'APIs',
      security: 'Security',
      testing: 'Testing',
    },
    skills: [
      {
        id: 'nodejs',
        name: 'Node.js',
        category: 'runtime',
        summary: 'Run JavaScript services and backend applications.',
        focus: ['Async I/O', 'HTTP services', 'Package ecosystem'],
        href: '/skills/backend/nodejs',
      },
      {
        id: 'nestjs',
        name: 'NestJS',
        category: 'frameworks',
        summary: 'Structure TypeScript APIs with modules and providers.',
        focus: [
          'Modules and dependency injection',
          'Controllers and services',
          'Request validation',
        ],
        href: '/skills/backend/nestjs',
      },
      {
        id: 'express',
        name: 'Express.js',
        category: 'frameworks',
        summary: 'Build lightweight APIs with routes and middleware.',
        focus: ['Route handlers', 'Middleware', 'Error handling'],
        href: '/skills/backend/express',
      },
      {
        id: 'rest',
        name: 'REST APIs',
        category: 'api',
        summary: 'Design predictable HTTP endpoints for application data.',
        focus: ['Resource-based routes', 'Request validation', 'Consistent responses'],
      },
      {
        id: 'jwt',
        name: 'JWT',
        category: 'security',
        summary: 'Add token-based authentication to API requests.',
        focus: ['Token validation', 'Protected routes', 'Access control'],
        href: '/skills/backend/jwt',
      },
      {
        id: 'testing',
        name: 'Jest & Supertest',
        category: 'testing',
        summary: 'Test services and API behavior.',
        focus: ['Unit tests', 'HTTP integration tests', 'Regression checks'],
      },
    ],
  },
  databases: {
    title: 'Database skills',
    description: 'Databases and tools for storing and querying application data.',
    categories: {
      sql: 'SQL',
      nosql: 'NoSQL',
      cache: 'Cache',
      orm: 'Data tools',
    },
    skills: [
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        category: 'sql',
        summary: 'Store relational data with SQL and transactions.',
        focus: ['Schemas and relations', 'Indexes', 'Queries and migrations'],
        href: '/skills/databases/postgresql',
      },
      {
        id: 'mysql',
        name: 'MySQL',
        category: 'sql',
        summary: 'Work with relational databases and SQL queries.',
        focus: ['Table design', 'Joins and queries', 'Indexes'],
        href: '/skills/databases/mysql',
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        category: 'nosql',
        summary: 'Model and query document-based application data.',
        focus: ['Document schemas', 'Mongoose models', 'Aggregation'],
        href: '/skills/databases/mongodb',
      },
      {
        id: 'firebase',
        name: 'Firebase',
        category: 'nosql',
        summary: 'Use managed data and services for web applications.',
        focus: ['Firestore', 'Realtime updates', 'Firebase SDK'],
        href: '/skills/databases/firebase',
      },
      {
        id: 'redis',
        name: 'Redis',
        category: 'cache',
        summary: 'Cache frequently used data in memory.',
        focus: ['Key-value data', 'Caching', 'Expiration policies'],
        href: '/skills/databases/redis',
      },
      {
        id: 'orm',
        name: 'TypeORM & Prisma',
        category: 'orm',
        summary: 'Map application models to relational databases.',
        focus: ['Typed models', 'Queries', 'Schema migrations'],
      },
    ],
  },
  design: {
    title: 'Design skills',
    description: 'Tools for interface design, graphics, motion, and 3D work.',
    categories: {
      ui: 'UI / UX',
      graphics: 'Graphics',
      motion: 'Motion',
      '3d': '3D',
    },
    skills: [
      {
        id: 'figma',
        name: 'Figma',
        category: 'ui',
        summary: 'Design interfaces and turn ideas into prototypes.',
        focus: ['Wireframes and layouts', 'Components', 'Interactive prototypes'],
        href: '/skills/design/figma',
      },
      {
        id: 'illustrator',
        name: 'Adobe Illustrator',
        category: 'graphics',
        summary: 'Create and edit vector graphics.',
        focus: ['Logos and icons', 'Shapes and paths', 'Scalable artwork'],
        href: '/skills/design/illustrator',
      },
      {
        id: 'photoshop',
        name: 'Adobe Photoshop',
        category: 'graphics',
        summary: 'Edit images and prepare visual assets.',
        focus: ['Image editing', 'Compositing', 'Exporting assets'],
        href: '/skills/design/photoshop',
      },
      {
        id: 'aftereffects',
        name: 'After Effects & Premiere',
        category: 'motion',
        summary: 'Create motion graphics and edit video.',
        focus: ['Animation', 'Compositing', 'Video editing'],
        href: '/skills/design/aftereffects',
      },
      {
        id: 'blender',
        name: 'Blender',
        category: '3d',
        summary: 'Create and render 3D assets.',
        focus: ['Modeling', 'Materials and lighting', 'Rendering'],
        href: '/skills/design/blender',
      },
    ],
  },
  'devops-tools': {
    title: 'DevOps & tools',
    description: 'Tools for shipping, hosting, and maintaining applications.',
    categories: {
      containers: 'Containers',
      'ci-cd': 'CI / CD',
      hosting: 'Hosting',
      networking: 'Networking',
      workflow: 'Workflow',
    },
    skills: [
      {
        id: 'docker-kubernetes',
        name: 'Docker & Kubernetes',
        category: 'containers',
        summary: 'Package applications and manage container deployments.',
        focus: ['Docker images', 'Container orchestration', 'Deployment manifests'],
        href: '/skills/devops-tools/docker-kubernetes',
      },
      {
        id: 'github-actions',
        name: 'GitHub Actions',
        category: 'ci-cd',
        summary: 'Automate checks and deployment workflows.',
        focus: ['Workflow configuration', 'Build and test jobs', 'Deployment automation'],
        href: '/skills/devops-tools/github-actions',
      },
      {
        id: 'vercel',
        name: 'Vercel',
        category: 'hosting',
        summary: 'Deploy web applications and preview changes.',
        focus: ['Build deployments', 'Preview environments', 'Custom domains'],
        href: '/skills/devops-tools/vercel',
      },
      {
        id: 'render',
        name: 'Render',
        category: 'hosting',
        summary: 'Host web services and application databases.',
        focus: ['Service deployment', 'Environment settings', 'Managed hosting'],
        href: '/skills/devops-tools/render',
      },
      {
        id: 'nginx',
        name: 'Nginx',
        category: 'networking',
        summary: 'Configure web servers and reverse proxies.',
        focus: ['Reverse proxying', 'TLS configuration', 'Request routing'],
        href: '/skills/devops-tools/nginx',
      },
      {
        id: 'git',
        name: 'Git & GitHub',
        category: 'workflow',
        summary: 'Track changes and collaborate through version control.',
        focus: ['Branches and commits', 'Pull requests', 'Conflict resolution'],
        href: '/skills/devops-tools/git',
      },
      {
        id: 'postman',
        name: 'Postman',
        category: 'workflow',
        summary: 'Send requests and inspect API responses.',
        focus: ['Request collections', 'Environment variables', 'API checks'],
        href: '/skills/devops-tools/postman',
      },
    ],
  },
};

const pageIcons = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  design: Palette,
  'devops-tools': Boxes,
} satisfies Record<SkillsCategory, typeof Code2>;

const pageAccents = {
  frontend: {
    icon: 'border-blue-900/80 bg-[#0b1633] text-blue-400',
    active: 'border-blue-900/80 bg-[#0b1633] text-blue-300',
    selected: 'border-blue-900/80 bg-[#0b1633] text-blue-100',
    marker: 'bg-blue-500',
    link: 'text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300',
  },
  backend: {
    icon: 'border-emerald-900/80 bg-emerald-950 text-emerald-400',
    active: 'border-emerald-900/80 bg-emerald-950 text-emerald-300',
    selected: 'border-emerald-900/80 bg-emerald-950 text-emerald-100',
    marker: 'bg-emerald-500',
    link: 'text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300',
  },
  databases: {
    icon: 'border-violet-900/80 bg-violet-950 text-violet-400',
    active: 'border-violet-900/80 bg-violet-950 text-violet-300',
    selected: 'border-violet-900/80 bg-violet-950 text-violet-100',
    marker: 'bg-violet-500',
    link: 'text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300',
  },
  design: {
    icon: 'border-pink-900/80 bg-pink-950 text-pink-400',
    active: 'border-pink-900/80 bg-pink-950 text-pink-300',
    selected: 'border-pink-900/80 bg-pink-950 text-pink-100',
    marker: 'bg-pink-500',
    link: 'text-pink-600 hover:text-pink-700 dark:text-pink-400 dark:hover:text-pink-300',
  },
  'devops-tools': {
    icon: 'border-amber-900/80 bg-amber-950 text-amber-400',
    active: 'border-amber-900/80 bg-amber-950 text-amber-300',
    selected: 'border-amber-900/80 bg-amber-950 text-amber-100',
    marker: 'bg-amber-500',
    link: 'text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300',
  },
};

export default function CategorySkillsExplorer({ category }: { category: SkillsCategory }) {
  const { skillPageText } = useTranslation();
  const page = pages[category];
  const accents = pageAccents[category];
  const Icon = pageIcons[category];
  const categoryIds = ['all', ...new Set(page.skills.map((skill) => skill.category))];
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedSkillId, setSelectedSkillId] = useState(page.skills[0].id);

  const localizedSkills = page.skills.map((skill) => ({
    ...skill,
    summary: skillPageText(`${category}`, `explorer.skills.${skill.id}.summary`, skill.summary),
    focus: skill.focus.map((item, index) =>
      skillPageText(`${category}`, `explorer.skills.${skill.id}.focus.${index}`, item),
    ),
  }));
  const normalizedQuery = query.trim().toLowerCase();
  const filteredSkills = localizedSkills.filter((skill) => {
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    const searchableText = [skill.name, skill.summary, ...skill.focus].join(' ').toLowerCase();
    return matchesCategory && searchableText.includes(normalizedQuery);
  });
  const selectedSkill =
    filteredSkills.find((skill) => skill.id === selectedSkillId) ?? filteredSkills[0];
  const title = skillPageText(
    `${category}`,
    'explorer.title',
    skillPageText(`${category}`, 'pageTitle', page.title),
  );

  return (
    <main className="h-full w-full overflow-y-auto rounded-[8px] border border-border/50 bg-background p-3 text-foreground shadow-sm">
      <div className="space-y-4">
        <header className="flex items-center gap-3 border-b border-border/40 pb-4">
          <div
            className={`flex size-9 shrink-0 items-center justify-center rounded-[8px] border ${accents.icon}`}
          >
            <Icon aria-hidden="true" className="size-5" />
          </div>
          <div>
            <h1 className="font-inter text-xl font-black uppercase tracking-tight md:text-[22px]">
              {title}
            </h1>
            <p className="text-[12px] text-muted-foreground">
              {skillPageText(`${category}`, 'explorer.description', page.description)}
            </p>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(15rem,0.7fr)]">
          <section aria-label={title}>
            <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div
                aria-label={skillPageText(
                  `${category}`,
                  'explorer.filterLabel',
                  'Filter by category',
                )}
                className="flex flex-wrap gap-1.5"
                role="group"
              >
                {categoryIds.map((id) => (
                  <button
                    key={id}
                    aria-pressed={activeCategory === id}
                    className={`rounded-[6px] border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase transition-colors ${
                      activeCategory === id
                        ? accents.active
                        : 'border-border/50 bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                    onClick={() => setActiveCategory(id)}
                    type="button"
                  >
                    {skillPageText(
                      `${category}`,
                      `explorer.categories.${id}`,
                      id === 'all' ? 'All' : page.categories[id],
                    )}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-2 rounded-[8px] border border-border/50 bg-card px-2.5 py-1.5 text-muted-foreground focus-within:ring-1 focus-within:ring-blue-500">
                <Search aria-hidden="true" className="size-4 shrink-0" />
                <span className="sr-only">
                  {skillPageText(`${category}`, 'explorer.searchLabel', 'Search skills')}
                </span>
                <input
                  className="w-full bg-transparent text-[11px] text-foreground outline-none placeholder:text-muted-foreground sm:w-32"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={skillPageText(`${category}`, 'explorer.searchPlaceholder', 'Search')}
                  type="search"
                  value={query}
                />
              </label>
            </div>

            {filteredSkills.length > 0 ? (
              <ul className="grid gap-2 sm:grid-cols-2">
                {filteredSkills.map((skill) => {
                  const isSelected = selectedSkill?.id === skill.id;

                  return (
                    <li key={skill.id}>
                      <button
                        aria-pressed={isSelected}
                        className={`h-full w-full rounded-[8px] border border-t-2 p-3 text-left transition-colors ${
                          isSelected
                            ? accents.selected
                            : 'border-border/40 border-t-current bg-card hover:bg-muted/40'
                        }`}
                        onClick={() => setSelectedSkillId(skill.id)}
                        type="button"
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span className="font-inter text-[12px] font-bold">{skill.name}</span>
                          <span className="rounded-[4px] bg-muted/70 px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">
                            {skillPageText(
                              `${category}`,
                              `explorer.categories.${skill.category}`,
                              page.categories[skill.category],
                            )}
                          </span>
                        </span>
                        <span
                          className={`mt-1.5 block text-[11px] leading-snug ${
                            isSelected ? 'opacity-75' : 'text-muted-foreground'
                          }`}
                        >
                          {skill.summary}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="rounded-[8px] border border-dashed border-border/50 p-6 text-center text-[11px] text-muted-foreground">
                {skillPageText(`${category}`, 'explorer.noResults', 'No skills match that search.')}
              </p>
            )}
          </section>

          <aside
            aria-live="polite"
            className="rounded-[8px] border border-border/40 bg-card p-4 shadow-sm"
          >
            {selectedSkill ? (
              <>
                <div
                  className={`mb-4 flex size-8 items-center justify-center rounded-[6px] border ${accents.icon}`}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </div>
                <p className="font-mono text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {skillPageText(`${category}`, 'explorer.selectedLabel', 'Selected skill')}
                </p>
                <h2 className="mt-1 font-inter text-lg font-bold">{selectedSkill.name}</h2>
                <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                  {selectedSkill.summary}
                </p>

                <h3 className="mt-5 flex items-center gap-2 font-inter text-[11px] font-bold">
                  <Sparkles aria-hidden="true" className={`size-4 ${accents.link.split(' ')[0]}`} />
                  {skillPageText(`${category}`, 'explorer.focusLabel', 'What I use it for')}
                </h3>
                <ul className="mt-2.5 space-y-2 border-t border-border/30 pt-3">
                  {selectedSkill.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[11px]">
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 size-1.5 rounded-full ${accents.marker}`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {selectedSkill.href && (
                  <Link
                    className={`mt-5 inline-flex items-center gap-1.5 border-t border-border/30 pt-3 font-inter text-[11px] font-semibold transition-colors ${accents.link}`}
                    href={selectedSkill.href}
                  >
                    {skillPageText(`${category}`, 'explorer.learnMore', 'View skill page')}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                )}
              </>
            ) : (
              <p className="text-[11px] text-muted-foreground">
                {skillPageText(
                  `${category}`,
                  'explorer.selectPrompt',
                  'Choose a skill to see details.',
                )}
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
