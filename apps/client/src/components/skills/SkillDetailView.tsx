'use client';

import { useTranslation } from '@/hooks/use-translation';
import {
  Atom,
  Boxes,
  Cloud,
  FileCode2,
  GitBranch,
  Globe,
  Image,
  Layers,
  Palette,
  Rocket,
  Search,
  Send,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

type SkillGroup = 'frontend' | 'backend' | 'design' | 'devops-tools';
type SkillKey =
  | 'react'
  | 'nextjs'
  | 'typescript'
  | 'tailwindcss'
  | 'html-css'
  | 'nodejs'
  | 'nestjs'
  | 'expressjs'
  | 'jwt'
  | 'figma'
  | 'illustrator'
  | 'photoshop'
  | 'after-effects'
  | 'blender'
  | 'docker'
  | 'github-actions'
  | 'github'
  | 'git'
  | 'nginx'
  | 'postman'
  | 'render'
  | 'vercel';
type DetailTab = 'focus' | 'approach' | 'stack';

interface FocusItem {
  label: string;
  description: string;
}

interface SkillProfile {
  title: string;
  href: string;
  summary: string;
  focus: FocusItem[];
  approach: string[];
  stack: string[];
}

const skills: Record<SkillKey, SkillProfile> = {
  react: {
    title: 'React',
    href: '/skills/frontend/react',
    summary: 'Build interfaces from reusable components, hooks, and state-driven interactions.',
    focus: [
      {
        label: 'Components',
        description: 'Keep UI pieces focused, reusable, and easy to compose.',
      },
      {
        label: 'Hooks and state',
        description: 'Manage local state and shared behavior with hooks.',
      },
      { label: 'Forms', description: 'Handle input, validation, and submission states.' },
      {
        label: 'Accessibility',
        description: 'Make controls usable with a keyboard and assistive tech.',
      },
    ],
    approach: [
      'Keep components focused on one responsibility.',
      'Place state where it is needed and share it deliberately.',
      'Cover loading, empty, and error states in the interface.',
    ],
    stack: ['React 19', 'TypeScript', 'React Hook Form', 'Zod'],
  },
  nextjs: {
    title: 'Next.js',
    href: '/skills/frontend/nextjs',
    summary: 'Build React applications with the App Router, server rendering, and route handlers.',
    focus: [
      { label: 'App Router', description: 'Organize routes and layouts around the app structure.' },
      {
        label: 'Server and client UI',
        description: 'Use server components by default and client components for interaction.',
      },
      {
        label: 'Data and routes',
        description: 'Connect pages to data and handle requests in route handlers.',
      },
      {
        label: 'Rendering',
        description: 'Choose rendering and caching behavior to fit each page.',
      },
    ],
    approach: [
      'Keep client JavaScript limited to interactive parts.',
      'Make loading and error states clear at the route level.',
      'Use metadata and semantic structure to support discoverability.',
    ],
    stack: ['App Router', 'React Server Components', 'Route Handlers', 'TypeScript'],
  },
  typescript: {
    title: 'TypeScript',
    href: '/skills/frontend/typescript',
    summary: 'Add clear types to UI, API data, and shared application logic.',
    focus: [
      {
        label: 'Component contracts',
        description: 'Define clear props and event types for components.',
      },
      {
        label: 'Data models',
        description: 'Represent API responses and application state explicitly.',
      },
      {
        label: 'Type narrowing',
        description: 'Handle different states safely with guards and unions.',
      },
      {
        label: 'Reusable types',
        description: 'Use generics and utility types where they improve clarity.',
      },
    ],
    approach: [
      'Prefer specific types over broad or implicit values.',
      'Validate untrusted data at runtime boundaries.',
      'Keep types close to the feature that owns them.',
    ],
    stack: ['Strict TypeScript', 'Interfaces', 'Generics', 'Zod'],
  },
  tailwindcss: {
    title: 'Tailwind CSS',
    href: '/skills/frontend/tailwind-css',
    summary: 'Build responsive interfaces with utility classes and shared design tokens.',
    focus: [
      {
        label: 'Responsive layouts',
        description: 'Adapt spacing and layout to different screen sizes.',
      },
      {
        label: 'Design tokens',
        description: 'Use consistent colors, spacing, and typography across components.',
      },
      { label: 'Component styling', description: 'Keep styles near the markup they describe.' },
      { label: 'Themes', description: 'Support dark mode and other theme variations.' },
    ],
    approach: [
      'Start with small screens and add layout changes at breakpoints.',
      'Reuse design tokens instead of repeating arbitrary values.',
      'Extract components when repeated markup needs a shared API.',
    ],
    stack: ['Tailwind CSS 4', 'CSS Variables', 'Responsive Variants', 'shadcn/ui'],
  },
  'html-css': {
    title: 'HTML & CSS',
    href: '/skills/frontend/html-css',
    summary: 'Build semantic page structure and responsive layouts with accessibility in mind.',
    focus: [
      {
        label: 'Semantic HTML',
        description: 'Choose native elements that describe the content and controls.',
      },
      { label: 'Layout', description: 'Use Grid and Flexbox to create adaptable page structures.' },
      { label: 'Responsive CSS', description: 'Keep content usable across viewport sizes.' },
      { label: 'Accessibility', description: 'Use labels, landmarks, and visible focus states.' },
    ],
    approach: [
      'Use native HTML elements before adding custom behavior.',
      'Keep styles predictable with clear layout rules.',
      'Check keyboard access and small-screen behavior as part of implementation.',
    ],
    stack: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid'],
  },
  nodejs: {
    title: 'Node.js',
    href: '/skills/backend/nodejs',
    summary: 'Build backend services and APIs on the JavaScript runtime.',
    focus: [
      {
        label: 'Runtime',
        description: 'Run JavaScript outside the browser for server-side tasks.',
      },
      {
        label: 'Async I/O',
        description: 'Handle network and file operations without blocking requests.',
      },
      { label: 'HTTP services', description: 'Create endpoints and connect application services.' },
      {
        label: 'Configuration',
        description: 'Manage environment settings and application startup.',
      },
    ],
    approach: [
      'Keep request handlers small and delegate application logic.',
      'Handle rejected promises and operational errors explicitly.',
      'Keep secrets and environment-specific settings out of source.',
    ],
    stack: ['Node.js', 'TypeScript', 'Express.js', 'NestJS'],
  },
  nestjs: {
    title: 'NestJS',
    href: '/skills/backend/nestjs',
    summary: 'Structure TypeScript backend applications with modules, controllers, and services.',
    focus: [
      { label: 'Modules', description: 'Organize related features and their providers.' },
      {
        label: 'Dependency injection',
        description: 'Connect services through explicit provider relationships.',
      },
      { label: 'Validation', description: 'Validate request data at the application boundary.' },
      {
        label: 'Guards and pipes',
        description: 'Apply authentication and request transformation consistently.',
      },
    ],
    approach: [
      'Group code by feature and keep controllers focused on HTTP concerns.',
      'Put business rules in services and validate incoming data.',
      'Keep module dependencies explicit and testable.',
    ],
    stack: ['NestJS', 'TypeScript', 'Mongoose', 'Jest'],
  },
  expressjs: {
    title: 'Express.js',
    href: '/skills/backend/express',
    summary: 'Build HTTP services with routes and middleware.',
    focus: [
      { label: 'Routing', description: 'Map HTTP methods and paths to focused handlers.' },
      {
        label: 'Middleware',
        description: 'Share request parsing, validation, and authentication steps.',
      },
      {
        label: 'Error handling',
        description: 'Return consistent errors from asynchronous handlers.',
      },
      {
        label: 'Request validation',
        description: 'Check client input before it reaches application logic.',
      },
    ],
    approach: [
      'Separate routing, business logic, and persistence.',
      'Use centralized error handling for consistent responses.',
      'Validate requests before processing them.',
    ],
    stack: ['Express.js', 'Node.js', 'TypeScript', 'Zod'],
  },
  jwt: {
    title: 'JWT',
    href: '/skills/backend/jwt',
    summary: 'Implement token-based authentication for API requests.',
    focus: [
      {
        label: 'Token validation',
        description: 'Verify signatures and reject invalid or expired tokens.',
      },
      {
        label: 'Claims and expiry',
        description: 'Keep claims minimal and use clear expiration policies.',
      },
      {
        label: 'Protected routes',
        description: 'Check authentication before allowing access to a resource.',
      },
      {
        label: 'Authorization',
        description: 'Apply access rules separately from token verification.',
      },
    ],
    approach: [
      'Keep signing secrets in environment configuration.',
      'Validate expiration and expected token properties.',
      'Return generic authentication errors without exposing sensitive details.',
    ],
    stack: ['JWT', 'Passport.js', 'NestJS Guards', 'Environment Variables'],
  },
  figma: {
    title: 'Figma',
    href: '/skills/design/figma',
    summary: 'Design interface layouts, reusable components, and interactive prototypes.',
    focus: [
      {
        label: 'Wireframes',
        description: 'Map page structure and key user flows before visual design.',
      },
      {
        label: 'Components',
        description: 'Reuse interface patterns with components and variants.',
      },
      { label: 'Prototypes', description: 'Link screens to test navigation and interactions.' },
      { label: 'Handoff', description: 'Prepare organized files and inspectable design details.' },
    ],
    approach: [
      'Start with content hierarchy and user flow.',
      'Reuse components to keep related screens consistent.',
      'Review layouts at mobile and desktop sizes.',
    ],
    stack: ['Components', 'Auto Layout', 'Variants', 'Prototyping'],
  },
  illustrator: {
    title: 'Illustrator',
    href: '/skills/design/illustrator',
    summary: 'Create scalable vector artwork for interfaces and visual identity.',
    focus: [
      { label: 'Vector shapes', description: 'Build artwork from editable paths and shapes.' },
      { label: 'Logos and icons', description: 'Prepare clean vector marks for digital use.' },
      { label: 'Typography', description: 'Arrange type with consistent hierarchy and spacing.' },
      { label: 'Export', description: 'Prepare SVG and raster assets for the web.' },
    ],
    approach: [
      'Keep paths and layers organized for later edits.',
      'Check legibility at the size where artwork will be used.',
      'Export only the formats and sizes the project needs.',
    ],
    stack: ['Vector paths', 'SVG', 'Layers', 'Typography'],
  },
  photoshop: {
    title: 'Photoshop',
    href: '/skills/design/photoshop',
    summary: 'Edit images and compose visual assets for digital projects.',
    focus: [
      {
        label: 'Image editing',
        description: 'Crop, retouch, and adjust images for their intended use.',
      },
      {
        label: 'Layers and masks',
        description: 'Make non-destructive edits with layers and masks.',
      },
      {
        label: 'Compositing',
        description: 'Combine visual elements while maintaining clear edges and lighting.',
      },
      { label: 'Export', description: 'Optimize image format and dimensions for delivery.' },
    ],
    approach: [
      'Keep source assets intact and edit non-destructively.',
      'Use masks to control edits without losing detail.',
      'Check output quality and file size before delivery.',
    ],
    stack: ['Layers', 'Masks', 'Compositing', 'Image export'],
  },
  'after-effects': {
    title: 'After Effects & Premiere Pro',
    href: '/skills/design/aftereffects',
    summary: 'Create motion graphics and edit video for digital content.',
    focus: [
      {
        label: 'Keyframe animation',
        description: 'Animate position, scale, and other visual properties over time.',
      },
      {
        label: 'Compositing',
        description: 'Combine footage, graphics, and effects in a composition.',
      },
      { label: 'Video editing', description: 'Trim and arrange clips into a clear sequence.' },
      { label: 'Rendering', description: 'Choose export settings for the intended platform.' },
    ],
    approach: [
      'Keep timing and transitions clear rather than adding motion without purpose.',
      'Organize compositions and source media for revision.',
      'Preview exports at the target resolution and format.',
    ],
    stack: ['Keyframes', 'Compositions', 'Premiere Pro', 'Video export'],
  },
  blender: {
    title: 'Blender',
    href: '/skills/design/blender',
    summary: 'Create 3D models, materials, and rendered scenes.',
    focus: [
      { label: 'Modeling', description: 'Build and refine meshes for a scene or asset.' },
      { label: 'Materials', description: 'Set surface properties and texture detail.' },
      { label: 'Lighting', description: 'Use lights and world settings to shape a scene.' },
      { label: 'Rendering', description: 'Set camera, resolution, and output for a final image.' },
    ],
    approach: [
      'Keep models and scene objects named and organized.',
      'Use a camera and lighting setup that supports the subject.',
      'Check render quality and file size against the intended use.',
    ],
    stack: ['Modeling', 'Materials', 'Lighting', 'Rendering'],
  },
  docker: {
    title: 'Docker & Kubernetes',
    href: '/skills/devops-tools/docker-kubernetes',
    summary: 'Package applications in containers and describe how they run.',
    focus: [
      { label: 'Images', description: 'Build reproducible images from application source.' },
      { label: 'Containers', description: 'Configure and run isolated application services.' },
      {
        label: 'Compose',
        description: 'Describe local multi-service setups in one configuration.',
      },
      { label: 'Kubernetes', description: 'Define workloads, services, and deployment settings.' },
    ],
    approach: [
      'Keep images small and avoid copying secrets into build layers.',
      'Configure services through environment and mounted settings.',
      'Use health checks and explicit resource settings where needed.',
    ],
    stack: ['Docker', 'Docker Compose', 'Kubernetes', 'Container images'],
  },
  'github-actions': {
    title: 'GitHub Actions',
    href: '/skills/devops-tools/github-actions',
    summary: 'Automate repository checks and application delivery with workflows.',
    focus: [
      {
        label: 'Workflow triggers',
        description: 'Run jobs for relevant pushes, pull requests, or schedules.',
      },
      {
        label: 'Build and test',
        description: 'Check code and run tests before changes are merged.',
      },
      { label: 'Deployment', description: 'Automate release steps after required checks pass.' },
      { label: 'Secrets', description: 'Provide credentials through protected workflow settings.' },
    ],
    approach: [
      'Keep workflows small and make job dependencies explicit.',
      'Run automated checks before deployment steps.',
      'Grant workflows only the permissions they need.',
    ],
    stack: ['YAML workflows', 'GitHub Actions', 'CI checks', 'Deployments'],
  },
  github: {
    title: 'GitHub',
    href: '/skills/devops-tools/github',
    summary: 'Manage repositories and collaborate on changes with GitHub.',
    focus: [
      { label: 'Repositories', description: 'Organize source code and project documentation.' },
      { label: 'Pull requests', description: 'Review changes before merging them into a branch.' },
      { label: 'Issues', description: 'Track work and discuss changes in one place.' },
      { label: 'Permissions', description: 'Control access to repositories and workflows.' },
    ],
    approach: [
      'Use focused branches and clear commit history.',
      'Keep pull requests scoped and easy to review.',
      'Document project setup and contribution steps.',
    ],
    stack: ['Repositories', 'Pull requests', 'Issues', 'GitHub Actions'],
  },
  git: {
    title: 'Git',
    href: '/skills/devops-tools/git',
    summary: 'Track source changes and collaborate through version control.',
    focus: [
      { label: 'Commits', description: 'Record small, understandable changes.' },
      {
        label: 'Branches',
        description: 'Work on features without changing the main line of development.',
      },
      { label: 'Merging', description: 'Integrate changes and resolve conflicts deliberately.' },
      { label: 'History', description: 'Inspect and compare earlier versions of a project.' },
    ],
    approach: [
      'Commit related changes together with clear messages.',
      'Review diffs before committing or merging.',
      'Use branches to isolate work in progress.',
    ],
    stack: ['Commits', 'Branches', 'Merges', 'GitHub'],
  },
  nginx: {
    title: 'Nginx',
    href: '/skills/devops-tools/nginx',
    summary: 'Configure web serving and reverse proxy behavior.',
    focus: [
      { label: 'Reverse proxy', description: 'Forward requests to application services.' },
      {
        label: 'Routing',
        description: 'Match hosts and paths to the correct content or upstream.',
      },
      { label: 'TLS', description: 'Configure HTTPS for incoming connections.' },
      { label: 'Static files', description: 'Serve assets directly when appropriate.' },
    ],
    approach: [
      'Keep server blocks and upstream configuration organized.',
      'Review headers and TLS settings for each deployment.',
      'Validate configuration before reloading the service.',
    ],
    stack: ['Reverse proxy', 'HTTP', 'TLS', 'Static serving'],
  },
  postman: {
    title: 'Postman',
    href: '/skills/devops-tools/postman',
    summary: 'Send API requests and organize repeatable checks.',
    focus: [
      { label: 'Requests', description: 'Configure methods, headers, query, and body data.' },
      { label: 'Collections', description: 'Group related requests for a service or workflow.' },
      {
        label: 'Environments',
        description: 'Reuse variables across local, test, and production setups.',
      },
      { label: 'Tests', description: 'Check status codes and response data after a request.' },
    ],
    approach: [
      'Keep request examples aligned with the API contract.',
      'Avoid storing secrets in shared collections.',
      'Use variables to switch environments safely.',
    ],
    stack: ['HTTP requests', 'Collections', 'Environments', 'Tests'],
  },
  render: {
    title: 'Render',
    href: '/skills/devops-tools/render',
    summary: 'Deploy web services and managed resources on Render.',
    focus: [
      { label: 'Services', description: 'Configure and deploy application services.' },
      {
        label: 'Build settings',
        description: 'Set commands and runtime configuration for a deployment.',
      },
      { label: 'Environment', description: 'Manage environment variables outside source code.' },
      { label: 'Databases', description: 'Connect services to managed data resources.' },
    ],
    approach: [
      'Keep build and start commands explicit.',
      'Configure secrets and environment values in the service settings.',
      'Review service logs when diagnosing deployment issues.',
    ],
    stack: ['Web services', 'Deployments', 'Environment variables', 'Managed databases'],
  },
  vercel: {
    title: 'Vercel',
    href: '/skills/devops-tools/vercel',
    summary: 'Deploy web applications and preview changes before release.',
    focus: [
      {
        label: 'Deployments',
        description: 'Build and publish changes from a connected repository.',
      },
      { label: 'Previews', description: 'Review a deployment before merging or releasing.' },
      {
        label: 'Environment variables',
        description: 'Configure values for development, preview, and production.',
      },
      { label: 'Domains', description: 'Connect project deployments to a custom domain.' },
    ],
    approach: [
      'Check build output and deployment logs after a release.',
      'Use preview deployments to review changes.',
      'Keep environment variables scoped to the correct environment.',
    ],
    stack: ['Deployments', 'Preview environments', 'Environment variables', 'Domains'],
  },
};

const skillNavigation: Record<
  SkillGroup,
  {
    id: SkillKey;
    icon: typeof Atom;
  }[]
> = {
  frontend: [
    { id: 'react', icon: Atom },
    { id: 'nextjs', icon: Globe },
    { id: 'typescript', icon: FileCode2 },
    { id: 'tailwindcss', icon: Palette },
    { id: 'html-css', icon: Layers },
  ],
  backend: [
    { id: 'nodejs', icon: Globe },
    { id: 'nestjs', icon: Layers },
    { id: 'expressjs', icon: Atom },
    { id: 'jwt', icon: FileCode2 },
  ],
  design: [
    { id: 'figma', icon: Palette },
    { id: 'illustrator', icon: Image },
    { id: 'photoshop', icon: Layers },
    { id: 'after-effects', icon: Sparkles },
    { id: 'blender', icon: Boxes },
  ],
  'devops-tools': [
    { id: 'docker', icon: Boxes },
    { id: 'github-actions', icon: Workflow },
    { id: 'github', icon: Globe },
    { id: 'git', icon: GitBranch },
    { id: 'nginx', icon: Server },
    { id: 'postman', icon: Send },
    { id: 'render', icon: Cloud },
    { id: 'vercel', icon: Rocket },
  ],
};

const tabs: DetailTab[] = ['focus', 'approach', 'stack'];

export default function SkillDetailView({
  category,
  skillKey,
  fillViewport = true,
}: {
  category: SkillGroup;
  skillKey: SkillKey;
  fillViewport?: boolean;
}) {
  const { t, tObject, tArray } = useTranslation();
  const [activeTab, setActiveTab] = useState<DetailTab>('focus');
  const [activeFocusIndex, setActiveFocusIndex] = useState(0);
  const [query, setQuery] = useState('');
  const profile = skills[skillKey];
  const title = t(`skillPages.${skillKey}.compact.title`, profile.title);
  const summary = t(`skillPages.${skillKey}.compact.summary`, profile.summary);
  const focusItems = tObject<FocusItem[]>(`skillPages.${skillKey}.compact.focus`, profile.focus);
  const approachItems = tArray<string>(`skillPages.${skillKey}.compact.approach`);
  const stackItems = tArray<string>(`skillPages.${skillKey}.compact.stack`);
  const displayApproach = approachItems.length > 0 ? approachItems : profile.approach;
  const displayStack = stackItems.length > 0 ? stackItems : profile.stack;
  const selectedFocus = focusItems[activeFocusIndex] ?? focusItems[0];
  const normalizedQuery = query.trim().toLowerCase();
  const visibleSkills = skillNavigation[category].filter((skill) => {
    const skillName = t(`skillPages.${skill.id}.compact.title`, skills[skill.id].title);
    return skillName.toLowerCase().includes(normalizedQuery);
  });

  const tabLabels: Record<DetailTab, string> = {
    focus: t(`skillPages.${skillKey}.compact.tabs.focus`, 'Focus'),
    approach: t(`skillPages.${skillKey}.compact.tabs.approach`, 'Approach'),
    stack: t(`skillPages.${skillKey}.compact.tabs.stack`, 'Stack'),
  };

  const navigationTitle = t(
    `skillPages.${skillKey}.compact.navigationTitle`,
    {
      frontend: 'Frontend',
      backend: 'Backend',
      design: 'Design',
      'devops-tools': 'DevOps & tools',
    }[category],
  );

  return (
    <main
      className={`w-full rounded-[8px] border border-border/50 bg-background p-3 text-foreground shadow-sm ${
        fillViewport ? 'h-full overflow-y-auto' : ''
      }`}
    >
      <div className="grid gap-3 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="rounded-[8px] border border-border/40 bg-card p-2">
          <div className="px-2 pb-2 pt-1">
            <p className="font-inter text-[11px] font-bold uppercase tracking-wide">
              {navigationTitle}
            </p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">
              {t(`skillPages.${skillKey}.compact.navigationHint`, 'Choose a skill')}
            </p>
          </div>
          <label className="mb-2 flex items-center gap-2 rounded-[6px] border border-border/50 bg-background px-2 py-1.5 text-muted-foreground focus-within:ring-1 focus-within:ring-blue-500">
            <Search aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="sr-only">
              {t(`skillPages.${skillKey}.compact.searchLabel`, `Search ${category} skills`)}
            </span>
            <input
              className="w-full bg-transparent text-[11px] text-foreground outline-none placeholder:text-muted-foreground"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t(`skillPages.${skillKey}.compact.searchPlaceholder`, 'Search')}
              type="search"
              value={query}
            />
          </label>

          <nav aria-label={navigationTitle}>
            <ul className="space-y-1">
              {visibleSkills.map((skill) => {
                const Icon = skill.icon;
                const isActive = skill.id === skillKey;
                const skillName = t(`skillPages.${skill.id}.compact.title`, skills[skill.id].title);

                return (
                  <li key={skill.id}>
                    <Link
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center gap-3 rounded-[6px] px-2.5 py-2 text-[12px] font-semibold transition-colors ${
                        isActive ? 'bg-[#82a8ff] text-white' : 'text-foreground hover:bg-muted'
                      }`}
                      href={skills[skill.id].href}
                    >
                      <Icon aria-hidden="true" className="size-4 shrink-0" />
                      <span className="truncate">{skillName}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            {visibleSkills.length === 0 && (
              <p className="px-2 py-3 text-[11px] text-muted-foreground">
                {t(`skillPages.${skillKey}.compact.noResults`, 'No matching skills.')}
              </p>
            )}
          </nav>
        </aside>

        <section className="min-w-0 rounded-[8px] border border-border/40 bg-card p-4 md:p-5">
          <header className="border-b border-border/40 pb-4">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
              {navigationTitle}
            </p>
            <h1 className="mt-1 font-inter text-xl font-black tracking-tight">{title}</h1>
            <p className="mt-1.5 max-w-2xl text-[12px] leading-relaxed text-muted-foreground">
              {summary}
            </p>
          </header>

          <div
            aria-label={t(`skillPages.${skillKey}.compact.tabsLabel`, 'Skill details')}
            className="mt-3 flex flex-wrap gap-1.5"
            role="tablist"
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                aria-controls="skill-detail-panel"
                aria-selected={activeTab === tab}
                className={`rounded-[6px] border px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase transition-colors ${
                  activeTab === tab
                    ? 'border-blue-900/80 bg-[#0b1633] text-blue-300'
                    : 'border-border/50 text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
                onClick={() => setActiveTab(tab)}
                role="tab"
                type="button"
              >
                {tabLabels[tab]}
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="mt-4 min-h-44"
            id="skill-detail-panel"
            role="tabpanel"
            tabIndex={0}
          >
            {activeTab === 'focus' && (
              <div>
                <h2 className="mb-3 font-inter text-[12px] font-bold">
                  {t(`skillPages.${skillKey}.compact.focusTitle`, 'Choose a topic')}
                </h2>
                <div className="grid gap-2 sm:grid-cols-2">
                  {focusItems.map((item, index) => (
                    <button
                      key={item.label}
                      aria-pressed={activeFocusIndex === index}
                      className={`rounded-[6px] border p-3 text-left transition-colors ${
                        activeFocusIndex === index
                          ? 'border-blue-500/60 bg-blue-500/10'
                          : 'border-border/40 bg-background hover:bg-muted/40'
                      }`}
                      onClick={() => setActiveFocusIndex(index)}
                      type="button"
                    >
                      <span className="text-[11px] font-semibold">{item.label}</span>
                    </button>
                  ))}
                </div>
                {selectedFocus && (
                  <p className="mt-3 rounded-[6px] border-l-2 border-blue-500 bg-background px-3 py-2 text-[11px] text-muted-foreground">
                    {selectedFocus.description}
                  </p>
                )}
              </div>
            )}

            {activeTab === 'approach' && (
              <div>
                <h2 className="mb-3 font-inter text-[12px] font-bold">
                  {t(`skillPages.${skillKey}.compact.approachTitle`, 'How I approach it')}
                </h2>
                <ul className="space-y-2">
                  {displayApproach.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-[6px] border border-border/40 bg-background p-3 text-[11px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-blue-500"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'stack' && (
              <div>
                <h2 className="mb-3 font-inter text-[12px] font-bold">
                  {t(`skillPages.${skillKey}.compact.stackTitle`, 'Related tools and concepts')}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {displayStack.map((item) => (
                    <span
                      key={item}
                      className="rounded-[5px] border border-border/50 bg-background px-2.5 py-1.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
