'use client';

import { useTheme } from '@/hooks/use-theme';
import { useTranslation } from '@/hooks/use-translation';
import { useAdminAuthStore } from '@/stores/admin-auth.store';
import { useTerminalStore } from '@/stores/terminal.store';
import { AnimatePresence, motion } from 'framer-motion';
import { History, Plus, Sparkles, SquareTerminal, Trash2, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

/*
|--------------------------------------------------------------------------
| Types
|--------------------------------------------------------------------------
*/

interface TerminalLine {
  id: number;
  type: 'command' | 'output' | 'blank' | 'section' | 'item' | 'error' | 'success' | 'info';
  content: string;
  prompt?: boolean;
  href?: string;
}

/*
|--------------------------------------------------------------------------
| Command Definitions
|--------------------------------------------------------------------------
*/

type Translate = ReturnType<typeof useTranslation>['t'];

const getCommands = (t: Translate): Record<string, TerminalLine[]> => ({
  dev: [
    {
      id: 1,
      type: 'success',
      content: t('terminal.workspaceReady', 'Portfolio workspace is ready.'),
    },
    { id: 2, type: 'output', content: 'This terminal runs portfolio commands in your browser.' },
  ],
  start: [
    { id: 1, type: 'output', content: t('terminal.portfolioVersion') },
    { id: 2, type: 'blank', content: '' },
    { id: 3, type: 'info', content: t('terminal.exploreCommands') },
  ],
  help: [
    { id: 1, type: 'output', content: 'Portfolio CLI v3.0' },
    { id: 2, type: 'blank', content: '' },
    { id: 3, type: 'section', content: 'Available commands' },
    { id: 4, type: 'blank', content: '' },
    { id: 5, type: 'item', content: 'start, dev — show workspace status' },
    { id: 6, type: 'item', content: 'home, about, projects, skills' },
    { id: 7, type: 'item', content: 'experience, certifications, contact, settings' },
    { id: 8, type: 'item', content: 'assistant, chat, ai — open the AI assistant' },
    { id: 9, type: 'item', content: 'search <query> — search pages, projects, and skills' },
    { id: 10, type: 'item', content: 'theme — toggle light/dark mode' },
    { id: 11, type: 'item', content: 'history — show recent commands' },
    { id: 12, type: 'item', content: 'clear — clear terminal output' },
    { id: 13, type: 'item', content: 'login <username> <password>, logout, dashboard' },
    { id: 14, type: 'item', content: 'portfolio <command> — optional command prefix' },
    { id: 15, type: 'blank', content: '' },
    {
      id: 16,
      type: 'output',
      content: 'This is a portfolio command terminal, not a system shell.',
    },
  ],
});

function getSearchResults(query: string): TerminalLine[] {
  const entries = [
    { title: 'Home', path: '/studio', keywords: 'workspace portfolio' },
    { title: 'About', path: '/about', keywords: 'profile' },
    { title: 'Projects', path: '/projects', keywords: 'work' },
    { title: 'Experience', path: '/experience', keywords: 'career education internships' },
    { title: 'Certifications', path: '/certification', keywords: 'certificates' },
    { title: 'Contact', path: '/contact', keywords: 'email social' },
    { title: 'AI Assistant', path: '/ai-assistant', keywords: 'assistant chat ai' },
    { title: 'Settings', path: '/settings', keywords: 'preferences' },
    {
      title: 'CONSULTIFY',
      path: '/projects/web-dev/consultify/project-details',
      keywords: 'consulting AI project',
    },
    {
      title: 'Portfolio Workspace',
      path: '/projects/web-dev/portfolio-workspace/project-details',
      keywords: 'portfolio website project',
    },
    { title: 'Skills', path: '/skills', keywords: 'technologies tech stack' },
    { title: 'Frontend', path: '/skills/frontend', keywords: 'frontend web development' },
    { title: 'Backend', path: '/skills/backend', keywords: 'backend server' },
    { title: 'Databases', path: '/skills/databases', keywords: 'database data storage' },
    { title: 'Design', path: '/skills/design', keywords: 'design creative' },
    { title: 'DevOps & Tools', path: '/skills/devops-tools', keywords: 'devops tools' },
    { title: 'APIs & Services', path: '/skills/apis-services', keywords: 'api services' },
    { title: 'Mobile & Desktop', path: '/skills/mobile-desktop', keywords: 'mobile desktop apps' },
    { title: 'Others', path: '/skills/others', keywords: 'other tools' },
    { title: 'React', path: '/skills/frontend/react', keywords: 'frontend javascript library' },
    { title: 'Next.js', path: '/skills/frontend/nextjs', keywords: 'frontend nextjs framework' },
    { title: 'TypeScript', path: '/skills/frontend/typescript', keywords: 'frontend javascript' },
    {
      title: 'Tailwind CSS',
      path: '/skills/frontend/tailwind-css',
      keywords: 'frontend styling css tailwindcss',
    },
    { title: 'HTML & CSS', path: '/skills/frontend/html-css', keywords: 'frontend markup styling' },
    { title: 'Node.js', path: '/skills/backend/nodejs', keywords: 'backend node javascript' },
    { title: 'NestJS', path: '/skills/backend/nestjs', keywords: 'backend node framework' },
    {
      title: 'Express.js',
      path: '/skills/backend/express',
      keywords: 'backend node server expressjs',
    },
    { title: 'JWT', path: '/skills/backend/jwt', keywords: 'backend authentication' },
    { title: 'Figma', path: '/skills/design/figma', keywords: 'design interface ui' },
    { title: 'Illustrator', path: '/skills/design/illustrator', keywords: 'design vector adobe' },
    { title: 'Photoshop', path: '/skills/design/photoshop', keywords: 'design image adobe' },
    {
      title: 'After Effects & Premiere Pro',
      path: '/skills/design/after-effects',
      keywords: 'design animation adobe aftereffects premiere',
    },
    { title: 'Blender', path: '/skills/design/blender', keywords: 'design 3d animation' },
    {
      title: 'Docker & Kubernetes',
      path: '/skills/devops-tools/docker',
      keywords: 'devops containers docker-kubernetes',
    },
    {
      title: 'GitHub Actions',
      path: '/skills/devops-tools/github-actions',
      keywords: 'devops ci cd',
    },
    { title: 'GitHub', path: '/skills/devops-tools/github', keywords: 'devops version control' },
    { title: 'Git', path: '/skills/devops-tools/git', keywords: 'devops version control' },
    { title: 'Nginx', path: '/skills/devops-tools/nginx', keywords: 'devops web server' },
    { title: 'Postman', path: '/skills/devops-tools/postman', keywords: 'devops api testing' },
    { title: 'Render', path: '/skills/devops-tools/render', keywords: 'devops deployment hosting' },
    { title: 'Vercel', path: '/skills/devops-tools/vercel', keywords: 'devops deployment hosting' },
    { title: 'MongoDB', path: '/skills/databases/mongodb', keywords: 'database nosql' },
    { title: 'PostgreSQL', path: '/skills/databases/postgresql', keywords: 'database sql' },
    { title: 'MySQL', path: '/skills/databases/mysql', keywords: 'database sql' },
    { title: 'Firebase', path: '/skills/databases/firebase', keywords: 'database cloud' },
    { title: 'Redis', path: '/skills/databases/redis', keywords: 'database cache' },
    { title: 'Cloudinary', path: '/skills/apis-services/cloudinary', keywords: 'api media images' },
    { title: 'Firebase API', path: '/skills/apis-services/firebase-api', keywords: 'api cloud' },
    { title: 'GitHub API', path: '/skills/apis-services/github-api', keywords: 'api github' },
    { title: 'OpenAI', path: '/skills/apis-services/openai', keywords: 'api ai' },
    { title: 'Resend', path: '/skills/apis-services/resend', keywords: 'api email' },
    { title: 'Stripe', path: '/skills/apis-services/stripe', keywords: 'api payments' },
    {
      title: 'React Native',
      path: '/skills/mobile-desktop/react-native',
      keywords: 'mobile app development',
    },
    { title: 'Expo', path: '/skills/mobile-desktop/expo', keywords: 'mobile app development' },
    {
      title: 'Progressive Web Apps',
      path: '/skills/mobile-desktop/pwa',
      keywords: 'mobile web pwa',
    },
    {
      title: 'Capacitor',
      path: '/skills/mobile-desktop/capacitor',
      keywords: 'mobile app development',
    },
    {
      title: 'Electron',
      path: '/skills/mobile-desktop/electron',
      keywords: 'desktop app development',
    },
    { title: 'Tauri', path: '/skills/mobile-desktop/tauri', keywords: 'desktop app development' },
    { title: 'ESLint', path: '/skills/others/eslint', keywords: 'tools linting' },
    { title: 'Jest', path: '/skills/others/jest', keywords: 'tools testing' },
    { title: 'npm', path: '/skills/others/npm', keywords: 'tools package manager' },
    { title: 'Prettier', path: '/skills/others/prettier', keywords: 'tools formatting' },
  ];
  const normalize = (value: string) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  const results = entries
    .filter(({ title, keywords }) =>
      tokens.every((token) => normalize(`${title} ${keywords}`).includes(token)),
    )
    .slice(0, 10);

  const lines: TerminalLine[] = [
    { id: 1, type: 'section', content: 'Search results' },
    ...(results.length > 0
      ? results.map((result, index) => ({
          id: index + 2,
          type: 'item' as const,
          content: `${result.title} — ${result.path}`,
          href: result.path,
        }))
      : [{ id: 2, type: 'output' as const, content: `No results found for "${query}".` }]),
    {
      id: results.length + 2,
      type: 'output',
      content:
        results.length > 0
          ? `Showing ${results.length} matching result${results.length === 1 ? '' : 's'}. Select a result to open it.`
          : 'Try a different search term.',
    },
  ];
  return lines;
}

/*
|--------------------------------------------------------------------------
| Line Renderer
|--------------------------------------------------------------------------
*/

function LineRenderer({
  line,
  onNavigate,
}: {
  line: TerminalLine;
  onNavigate: (path: string) => void;
}) {
  if (line.type === 'blank') return <div className="h-2" />;

  const classMap: Record<string, string> = {
    command: 'text-brand font-semibold',
    output: 'text-foreground',
    section: 'text-foreground font-semibold',
    item: 'text-foreground-secondary pl-2',
    success: 'text-success',
    info: 'text-brand',
    error: 'text-error',
  };

  const href = line.href;
  const content = href ? (
    <button
      type="button"
      onClick={() => onNavigate(href)}
      className="text-left text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
    >
      {line.content}
    </button>
  ) : (
    line.content
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.15 }}
      className={`font-mono text-[11px] leading-relaxed ${classMap[line.type] ?? 'text-foreground'}`}
    >
      {content}
    </motion.div>
  );
}

/*
|--------------------------------------------------------------------------
| Terminal Block (one full command + output block)
|--------------------------------------------------------------------------
*/

interface HistoryBlock {
  id: number;
  command: string;
  lines: TerminalLine[];
}

/*
|--------------------------------------------------------------------------
| Terminal Modal
|--------------------------------------------------------------------------
*/

export function TerminalModal() {
  const { t } = useTranslation();
  const router = useRouter();
  const { isOpen, close } = useTerminalStore();
  const login = useAdminAuthStore((state) => state.login);
  const logout = useAdminAuthStore((state) => state.logout);
  const isAuthenticated = useAdminAuthStore((state) => state.isAuthenticated);
  const { theme, toggleTheme } = useTheme();
  const COMMANDS = getCommands(t);
  const [history, setHistory] = useState<HistoryBlock[]>([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistoryIdx, setCmdHistoryIdx] = useState(-1);
  const [blockCounter, setBlockCounter] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const routeCommand = (path: string) => {
    setInput('');
    router.push(path);
    close();
  };

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 350);
    }
  }, [isOpen]);

  // Scroll to bottom on new output
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [close]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;

    const parts = raw.split(/\s+/);
    const hasPortfolioPrefix = parts[0].toLowerCase() === 'portfolio' && parts.length > 1;
    const cmd = (hasPortfolioPrefix ? parts[1] : parts[0]).toLowerCase();
    const arg = hasPortfolioPrefix ? parts.slice(2).join(' ') : parts.slice(1).join(' ');
    const fullCmd = raw;

    let outputLines: TerminalLine[] = [];

    if (cmd === 'clear') {
      setHistory([]);
      setBlockCounter(0);
      setInput('');
      setCmdHistoryIdx(-1);
      setCmdHistory((prev) => [raw, ...prev]);
      return;
    }

    if (cmd === 'login') {
      const [username, password] = arg.split(/\s+/).filter(Boolean);
      if (!username || !password) {
        outputLines = [
          { id: 1, type: 'error', content: 'Username and password are required.' },
          { id: 2, type: 'output', content: 'Usage: login <username> <password>' },
        ];
      } else {
        const success = await login(username, password);
        outputLines = success
          ? [
              { id: 1, type: 'success', content: 'Admin access granted by the server.' },
              { id: 2, type: 'output', content: 'Dashboard is now unlocked for this session.' },
            ]
          : [
              { id: 1, type: 'error', content: 'Authentication failed.' },
              {
                id: 2,
                type: 'output',
                content: 'Use the admin username and password configured on the server.',
              },
            ];

        if (success) {
          router.push('/dashboard');
          close();
        }
      }
    } else if (cmd === 'logout') {
      try {
        await logout();
        outputLines = [
          { id: 1, type: 'info', content: 'Admin session closed.' },
          { id: 2, type: 'output', content: 'Dashboard access has been revoked.' },
        ];
      } catch {
        outputLines = [
          {
            id: 1,
            type: 'error',
            content: 'Could not contact the server to end the admin session.',
          },
          { id: 2, type: 'output', content: 'Your local admin state has been cleared.' },
        ];
      }
    } else if (cmd === 'dashboard') {
      if (isAuthenticated) {
        router.push('/dashboard');
        close();
        outputLines = [
          { id: 1, type: 'success', content: 'Dashboard access is enabled.' },
          { id: 2, type: 'output', content: 'Opening /dashboard...' },
        ];
      } else {
        outputLines = [
          { id: 1, type: 'error', content: 'Dashboard is restricted to admins only.' },
          { id: 2, type: 'output', content: 'Run: portfolio login <username> <password>' },
        ];
      }
    } else if (cmd === 'start' || cmd === 'dev') {
      outputLines = COMMANDS[cmd];
    } else if (['home', 'index', 'landing'].includes(cmd)) {
      routeCommand('/studio');
      return;
    } else if (cmd === 'about') {
      routeCommand('/about');
      return;
    } else if (cmd === 'projects') {
      routeCommand('/projects');
      return;
    } else if (cmd === 'skills') {
      routeCommand('/skills');
      return;
    } else if (cmd === 'experience') {
      routeCommand('/experience');
      return;
    } else if (cmd === 'certifications' || cmd === 'certification') {
      routeCommand('/certification');
      return;
    } else if (cmd === 'contact') {
      routeCommand('/contact');
      return;
    } else if (cmd === 'assistant' || cmd === 'chat' || cmd === 'ai') {
      routeCommand('/ai-assistant');
      return;
    } else if (cmd === 'settings') {
      routeCommand('/settings');
      return;
    } else if (cmd === 'theme') {
      toggleTheme();
      outputLines = [
        {
          id: 1,
          type: 'success',
          content: `Theme switched to ${theme === 'dark' ? 'light' : 'dark'} mode.`,
        },
        { id: 2, type: 'output', content: 'UI preferences updated immediately.' },
      ];
    } else if (cmd === 'history') {
      outputLines = [
        { id: 1, type: 'section', content: 'Command History' },
        ...cmdHistory.slice(0, 8).map((item, index) => ({
          id: index + 2,
          type: 'item' as const,
          content: `${index + 1}. ${item}`,
        })),
        ...(cmdHistory.length === 0
          ? [{ id: 2, type: 'output' as const, content: 'No commands in this session yet.' }]
          : []),
      ];
    } else if (cmd === 'search') {
      outputLines = arg
        ? getSearchResults(arg)
        : [
            { id: 1, type: 'error', content: 'A search query is required.' },
            { id: 2, type: 'output', content: 'Usage: search <query>' },
          ];
    } else if (cmd === 'help' || cmd === 'portfolio') {
      outputLines = COMMANDS.help;
    } else if (COMMANDS[cmd]) {
      outputLines = COMMANDS[cmd];
    } else {
      outputLines = [
        { id: 1, type: 'error', content: `Command not found: ${cmd}` },
        { id: 2, type: 'output', content: 'Type "portfolio help" for available commands.' },
      ];
    }

    const nextBlockId = blockCounter + 1;
    setBlockCounter(nextBlockId);
    const commandLabel =
      cmd === 'login'
        ? `${hasPortfolioPrefix ? 'portfolio ' : ''}login [credentials hidden]`
        : fullCmd;
    setHistory((prev) => [...prev, { id: nextBlockId, command: commandLabel, lines: outputLines }]);
    if (cmd !== 'login') {
      setCmdHistory((prev) => [raw, ...prev]);
    }
    setCmdHistoryIdx(-1);
    setInput('');
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(cmdHistoryIdx + 1, cmdHistory.length - 1);
      setCmdHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = Math.max(cmdHistoryIdx - 1, -1);
      setCmdHistoryIdx(nextIdx);
      setInput(nextIdx === -1 ? '' : (cmdHistory[nextIdx] ?? ''));
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="terminal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Terminal Modal — grows from bottom up */}
          <motion.div
            key="terminal-modal"
            role="dialog"
            aria-label="Portfolio Terminal"
            aria-modal="true"
            initial={{ opacity: 0, y: '100%', scaleY: 0.6 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: '100%', scaleY: 0.6 }}
            transition={{
              type: 'spring',
              stiffness: 340,
              damping: 34,
              opacity: { duration: 0.18 },
            }}
            className="fixed bottom-0 left-1/2 z-[101] flex w-[min(900px,96vw)] -translate-x-1/2 flex-col overflow-hidden rounded-t-[8px] border border-b-0 border-border bg-background shadow-[0_-8px_40px_rgba(0,0,0,0.18)] dark:shadow-[0_-8px_40px_rgba(0,0,0,0.55)]"
            style={{ originY: 1 } as React.CSSProperties}
          >
            {/* ── Title Bar ── */}
            <div className="flex shrink-0 items-center justify-between border-b border-border bg-background-secondary px-4 py-2">
              <div className="flex items-center gap-2.5">
                <div className="flex size-7 items-center justify-center rounded-sm bg-brand/10">
                  <SquareTerminal className="size-4 text-brand" strokeWidth={1.8} />
                </div>
                <span className="text-[12px] font-semibold text-foreground">
                  Portfolio Terminal
                </span>
                <span className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
                  <span className="size-1.5 rounded-full bg-success" />
                  Ready
                </span>
              </div>

              {/* Tab bar */}
              <div className="flex items-center gap-1 text-[11px] text-foreground-secondary">
                <button
                  type="button"
                  title="New Session"
                  onClick={() => {
                    setHistory([]);
                    setInput('');
                    setCmdHistory([]);
                    setBlockCounter(0);
                    setCmdHistoryIdx(-1);
                  }}
                  className="flex items-center gap-1 rounded-sm px-2 py-1 transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Plus className="size-3.5" strokeWidth={1.8} />
                  <span>New Session</span>
                </button>
                <button
                  type="button"
                  title="Clear output"
                  onClick={() => {
                    setHistory([]);
                    setBlockCounter(0);
                    setInput('');
                    setCmdHistoryIdx(-1);
                  }}
                  className="flex items-center gap-1 rounded-sm px-2 py-1 transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Trash2 className="size-3.5" strokeWidth={1.8} />
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  title="History"
                  onClick={() => {
                    setHistory((prev) => [
                      ...prev,
                      {
                        id: Date.now(),
                        command: 'history',
                        lines: [
                          { id: 1, type: 'section', content: 'Recent Commands' },
                          ...cmdHistory.slice(0, 8).map((entry, index) => ({
                            id: index + 2,
                            type: 'item' as const,
                            content: `${index + 1}. ${entry}`,
                          })),
                          ...(cmdHistory.length === 0
                            ? [{ id: 2, type: 'output' as const, content: 'No commands yet.' }]
                            : []),
                        ],
                      },
                    ]);
                  }}
                  className="flex items-center gap-1 rounded-sm px-2 py-1 transition-colors hover:bg-muted hover:text-foreground"
                >
                  <History className="size-3.5" strokeWidth={1.8} />
                  <span>History</span>
                </button>
                <button
                  type="button"
                  title="AI"
                  onClick={() => {
                    router.push('/ai-assistant');
                    close();
                  }}
                  className="flex items-center gap-1 rounded-sm px-2 py-1 transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Sparkles className="size-3.5" strokeWidth={1.8} />
                  <span>AI</span>
                </button>
                {/* Divider */}
                <div className="mx-1 h-4 w-px bg-border" />

                <button
                  type="button"
                  aria-label="Close terminal"
                  onClick={close}
                  className="flex items-center rounded-sm p-1 transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="size-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>

            {/* ── Scrollable Output ── */}
            <div
              className="flex-1 overflow-y-auto px-5 py-4 font-mono text-[11px]"
              style={{ height: '360px', maxHeight: '60vh' }}
              onClick={() => inputRef.current?.focus()}
            >
              {/* Welcome message if no history */}
              {history.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="text-foreground-secondary"
                >
                  <div className="text-success font-semibold">Portfolio Workspace v3.0</div>
                  <div className="mt-1 text-foreground-disabled">
                    Type <span className="text-brand">portfolio help</span> to see all commands.
                    Press <span className="text-brand">Esc</span> to close.
                  </div>
                  <div className="mt-3 h-px bg-border" />
                </motion.div>
              )}

              {/* History blocks */}
              {history.map((block) => (
                <div key={block.id} className="mt-3">
                  {/* Prompt line */}
                  <div className="flex items-center gap-1.5 font-mono text-[11px]">
                    <span className="text-success font-semibold select-none">→</span>
                    <span className="text-foreground-secondary select-none">~/portfolio</span>
                    <span className="text-brand font-semibold">{block.command}</span>
                  </div>
                  {/* Output */}
                  <div className="mt-1.5 pl-4 border-l border-border/40 ml-1">
                    {block.lines.map((line, idx) => (
                      <LineRenderer
                        key={`${block.id}-${idx}`}
                        line={line}
                        onNavigate={routeCommand}
                      />
                    ))}
                  </div>
                </div>
              ))}

              <div ref={bottomRef} />
            </div>

            {/* ── Input Bar ── */}
            <form
              onSubmit={handleSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-border bg-background-secondary px-5 py-3"
            >
              <span className="shrink-0 font-mono text-[11px] font-semibold text-success select-none">
                →
              </span>
              <span className="shrink-0 font-mono text-[11px] text-foreground-secondary select-none">
                ~/portfolio
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="portfolio help"
                aria-label="Terminal input"
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent font-mono text-[11px] text-foreground caret-brand outline-none placeholder:text-foreground-disabled"
              />
              <button
                type="submit"
                className="shrink-0 rounded-sm bg-brand px-3 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Run
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
