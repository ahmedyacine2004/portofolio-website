'use client';

import { AnimatePresence, motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Compass,
  CornerDownLeft,
  FileText,
  Folder,
  Infinity as InfinityIcon,
  Sparkles,
  SquareTerminal,
  Sun,
  Tag,
  Terminal,
  X,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { useTheme } from '@/hooks/use-theme';
import { useTranslation } from '@/hooks/use-translation';
import { readStoredPreferences } from '@/lib/preferences';
import { useCommandPaletteStore } from '@/stores/command-palette.store';
import { useTerminalStore } from '@/stores/terminal.store';

/*
|--------------------------------------------------------------------------
| Types
|--------------------------------------------------------------------------
*/

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Navigation' | 'Terminal Commands' | 'Quick Actions';
  Icon: LucideIcon;
  badge?: string;
  action: (ctx: CommandContext) => void;
}

interface CommandContext {
  router: ReturnType<typeof useRouter>;
  openTerminal: () => void;
  toggleTheme: () => void;
  runCliCommand: (cmd: string) => void;
  showOutput: (lines: TerminalOutputLine[]) => void;
  close: () => void;
}

interface TerminalOutputLine {
  id: number;
  type: 'command' | 'output' | 'success' | 'info' | 'error' | 'section' | 'item' | 'blank';
  content: string;
}

/*
|--------------------------------------------------------------------------
| Portfolio Command Output
|--------------------------------------------------------------------------
*/

type Translate = ReturnType<typeof useTranslation>['t'];

const getCliCommandOutputs = (t: Translate): Record<string, TerminalOutputLine[]> => ({
  dev: [
    { id: 1, type: 'success', content: t('commandPalette.workspaceReady') },
    { id: 2, type: 'info', content: t('commandPalette.browserCommandInfo') },
  ],
  start: [
    { id: 1, type: 'output', content: t('commandPalette.portfolioVersion') },
    { id: 2, type: 'blank', content: '' },
    { id: 3, type: 'info', content: t('commandPalette.welcomeBack') },
    { id: 4, type: 'blank', content: '' },
    { id: 5, type: 'output', content: t('commandPalette.exploreCommands') },
  ],
  about: [
    { id: 1, type: 'section', content: t('commandPalette.aboutSummary') },
    { id: 2, type: 'blank', content: '' },
    { id: 3, type: 'success', content: t('commandPalette.developerProfile') },
    { id: 4, type: 'success', content: t('commandPalette.metadata') },
    { id: 5, type: 'success', content: t('commandPalette.socialLinks') },
    { id: 6, type: 'blank', content: '' },
    { id: 7, type: 'output', content: t('commandPalette.ready') },
  ],
  projects: [
    { id: 1, type: 'info', content: t('commandPalette.openingProjects') },
    { id: 2, type: 'blank', content: '' },
    { id: 3, type: 'output', content: t('commandPalette.projectsFound') },
    { id: 4, type: 'section', content: t('commandPalette.featured') },
    { id: 5, type: 'item', content: t('commandPalette.consultify') },
    { id: 6, type: 'item', content: t('commandPalette.portfolio') },
  ],
  skills: [
    { id: 1, type: 'info', content: t('commandPalette.openingSkills') },
    { id: 2, type: 'blank', content: '' },
    { id: 3, type: 'section', content: t('commandPalette.indexedTechStack') },
    { id: 4, type: 'item', content: t('commandPalette.skillsFrontend') },
    { id: 5, type: 'item', content: t('commandPalette.skillsBackend') },
    { id: 6, type: 'item', content: t('commandPalette.skillsDatabases') },
    { id: 7, type: 'item', content: t('commandPalette.skillsDesign') },
    { id: 8, type: 'item', content: t('commandPalette.skillsDevOps') },
    { id: 9, type: 'item', content: t('commandPalette.skillsApis') },
    { id: 10, type: 'item', content: t('commandPalette.skillsMobile') },
    { id: 11, type: 'item', content: t('commandPalette.skillsOthers') },
  ],
  experience: [
    { id: 1, type: 'section', content: t('commandPalette.experienceSummary') },
    { id: 2, type: 'blank', content: '' },
  ],
  help: [
    { id: 1, type: 'output', content: t('commandPalette.portfolioHelp') },
    { id: 2, type: 'blank', content: '' },
    { id: 3, type: 'item', content: t('commandPalette.helpDev') },
    { id: 4, type: 'item', content: t('commandPalette.helpStart') },
    { id: 5, type: 'item', content: t('commandPalette.helpAbout') },
    { id: 6, type: 'item', content: t('commandPalette.helpProjects') },
    { id: 7, type: 'item', content: t('commandPalette.helpSkills') },
    { id: 8, type: 'item', content: t('commandPalette.helpExperience') },
    { id: 9, type: 'item', content: t('commandPalette.help') },
    { id: 10, type: 'blank', content: '' },
    { id: 11, type: 'info', content: t('commandPalette.browserCommandInfo') },
  ],
});

/*
|--------------------------------------------------------------------------
| Command Items List
|--------------------------------------------------------------------------
*/

const getCommandItems = (t: Translate): CommandItem[] => [
  // Navigation
  {
    id: 'nav-home',
    title: t('commandPalette.goToHome'),
    subtitle: t('commandPalette.goToHomeDesc'),
    category: 'Navigation',
    Icon: Compass,
    badge: 'Page',
    action: ({ router, close }) => {
      router.push('/studio');
      close();
    },
  },
  {
    id: 'nav-about',
    title: 'About',
    subtitle: 'Open the about profile page',
    category: 'Navigation',
    Icon: Folder,
    badge: 'Page',
    action: ({ router, close }) => {
      router.push('/about');
      close();
    },
  },
  {
    id: 'nav-projects',
    title: t('commandPalette.goToProjects'),
    subtitle: t('commandPalette.goToProjectsDesc'),
    category: 'Navigation',
    Icon: Folder,
    badge: 'Page',
    action: ({ router, close }) => {
      router.push('/projects');
      close();
    },
  },
  {
    id: 'nav-skills',
    title: 'Skills',
    subtitle: 'Open the skills and capabilities overview',
    category: 'Navigation',
    Icon: InfinityIcon,
    badge: 'Page',
    action: ({ router, close }) => {
      router.push('/skills');
      close();
    },
  },
  {
    id: 'nav-contact',
    title: t('commandPalette.goToContact'),
    subtitle: t('commandPalette.goToContactDesc'),
    category: 'Navigation',
    Icon: FileText,
    badge: 'Page',
    action: ({ router, close }) => {
      router.push('/contact');
      close();
    },
  },
  {
    id: 'nav-settings',
    title: 'Settings',
    subtitle: 'Open the settings panel',
    category: 'Navigation',
    Icon: Folder,
    badge: 'Page',
    action: ({ router, close }) => {
      router.push('/settings');
      close();
    },
  },

  // Terminal Commands
  {
    id: 'cmd-dev',
    title: t('commandPalette.dev'),
    subtitle: t('commandPalette.devDesc'),
    category: 'Terminal Commands',
    Icon: Terminal,
    badge: 'CLI',
    action: ({ runCliCommand }) => runCliCommand('dev'),
  },
  {
    id: 'cmd-help',
    title: t('commandPalette.portfolioHelp'),
    subtitle: t('commandPalette.portfolioHelpDesc'),
    category: 'Terminal Commands',
    Icon: SquareTerminal,
    badge: 'CLI',
    action: ({ runCliCommand }) => runCliCommand('help'),
  },
  {
    id: 'cmd-projects',
    title: t('commandPalette.projectsCmd'),
    subtitle: t('commandPalette.projectsCmdDesc'),
    category: 'Terminal Commands',
    Icon: Code2,
    badge: 'CLI',
    action: ({ runCliCommand }) => runCliCommand('projects'),
  },
  {
    id: 'cmd-skills',
    title: t('commandPalette.skillsCmd'),
    subtitle: t('commandPalette.skillsCmdDesc'),
    category: 'Terminal Commands',
    Icon: Tag,
    badge: 'CLI',
    action: ({ runCliCommand }) => runCliCommand('skills'),
  },
  {
    id: 'cmd-experience',
    title: t('commandPalette.experienceCmd'),
    subtitle: t('commandPalette.experienceCmdDesc'),
    category: 'Terminal Commands',
    Icon: Sparkles,
    badge: 'CLI',
    action: ({ runCliCommand }) => runCliCommand('experience'),
  },
  {
    id: 'cmd-toggle-terminal',
    title: t('commandPalette.openTerminal'),
    subtitle: t('commandPalette.openTerminalDesc'),
    category: 'Terminal Commands',
    Icon: Terminal,
    badge: 'Tool',
    action: ({ openTerminal, close }) => {
      openTerminal();
      close();
    },
  },

  // Quick Actions & System
  {
    id: 'act-toggle-theme',
    title: t('commandPalette.toggleTheme'),
    subtitle: t('commandPalette.toggleThemeDesc'),
    category: 'Quick Actions',
    Icon: Sun,
    badge: 'System',
    action: ({ toggleTheme, close }) => {
      toggleTheme();
      close();
    },
  },
  {
    id: 'act-ai-chat',
    title: t('commandPalette.askAssistant'),
    subtitle: t('commandPalette.askAssistantDesc'),
    category: 'Quick Actions',
    Icon: Sparkles,
    badge: 'AI',
    action: ({ router, close, showOutput }) => {
      if (!readStoredPreferences().aiAssistantEnabled) {
        showOutput([{ id: 1, type: 'info', content: t('commandPalette.aiAssistantDisabled') }]);
        return;
      }

      router.push('/ai-assistant');
      close();
    },
  },
];

/*
|--------------------------------------------------------------------------
| Command Palette Component
|--------------------------------------------------------------------------
*/

export function CommandPaletteModal() {
  const { isOpen, toggle } = useCommandPaletteStore();

  useEffect(() => {
    const handleGlobalKeydown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener('keydown', handleGlobalKeydown);
    return () => window.removeEventListener('keydown', handleGlobalKeydown);
  }, [toggle]);

  return <AnimatePresence>{isOpen && <CommandPaletteDialog />}</AnimatePresence>;
}

function CommandPaletteDialog() {
  const { t, locale } = useTranslation();
  const router = useRouter();
  const close = useCommandPaletteStore((state) => state.close);
  const openTerminal = useTerminalStore((s) => s.open);
  const { toggleTheme } = useTheme();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<
    'all' | 'Navigation' | 'Terminal Commands' | 'Quick Actions'
  >('all');
  const [terminalOutput, setTerminalOutput] = useState<TerminalOutputLine[] | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const COMMAND_ITEMS = getCommandItems(t);
  const CLI_COMMAND_OUTPUTS = getCliCommandOutputs(t);

  // Focus input when the dialog mounts.
  useEffect(() => {
    const timeout = window.setTimeout(() => inputRef.current?.focus(), 100);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (terminalOutput) {
      inputRef.current?.focus();
    }
  }, [terminalOutput]);

  const normalizedQuery = query
    .trim()
    .replace(/^portfolio(?:\s+|$)/i, '')
    .trim();
  const queryTerms = normalizedQuery
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/\s+/)
    .filter(Boolean);
  const filteredItems = COMMAND_ITEMS.filter((item) => {
    if (activeTab !== 'all' && item.category !== activeTab) {
      return false;
    }

    const searchableText = `${item.title} ${item.subtitle} ${item.category}`
      .toLocaleLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return queryTerms.every((term) => searchableText.includes(term));
  });

  const activeSelectedIndex = Math.min(selectedIndex, Math.max(filteredItems.length - 1, 0));

  // Run CLI command function
  const runCliCommand = (cmdName: string) => {
    const lines = Object.prototype.hasOwnProperty.call(CLI_COMMAND_OUTPUTS, cmdName)
      ? CLI_COMMAND_OUTPUTS[cmdName]
      : [
          { id: 1, type: 'error' as const, content: `Command not found: ${cmdName}` },
          { id: 2, type: 'output' as const, content: 'Type "help" for available commands.' },
        ];
    setTerminalOutput(lines);
  };

  const context: CommandContext = {
    router,
    openTerminal,
    toggleTheme,
    runCliCommand,
    showOutput: (lines) => setTerminalOutput(lines),
    close,
  };

  // Execute selected item
  const handleExecute = (item: CommandItem) => {
    item.action(context);
  };

  // Handle Form submit / Enter key in raw input mode
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (terminalOutput) {
      setTerminalOutput(null);
      return;
    }

    const portfolioCommand = /^portfolio(?:\s+(.*))?$/i.exec(query.trim());
    if (portfolioCommand) {
      const rawCmd = (portfolioCommand[1] ?? '').trim().toLowerCase();
      const hasCliCommand = Object.prototype.hasOwnProperty.call(CLI_COMMAND_OUTPUTS, rawCmd);

      if (!rawCmd || rawCmd === 'help' || hasCliCommand) {
        runCliCommand(rawCmd || 'help');
        return;
      }

      if (filteredItems.length === 0) {
        runCliCommand(rawCmd);
        return;
      }
    }

    if (filteredItems.length > 0 && filteredItems[activeSelectedIndex]) {
      handleExecute(filteredItems[activeSelectedIndex]);
    }
  };

  // Key navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (terminalOutput) {
        setTerminalOutput(null);
      } else {
        close();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
      return;
    }

    if (
      e.key === 'Enter' &&
      e.target instanceof HTMLElement &&
      e.target.closest('[data-palette-command-item]')
    ) {
      e.preventDefault();
      const selectedItem = filteredItems[activeSelectedIndex];
      if (selectedItem) {
        handleExecute(selectedItem);
      }
    }
  };

  // Scroll selected item into view
  useEffect(() => {
    if (!listRef.current) return;
    const selectedEl = listRef.current.querySelector('[data-selected="true"]');
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeTab, locale, query, activeSelectedIndex]);

  return (
    <>
      {/* Backdrop + Centered Overlay Wrapper */}
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          key="cmd-palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={close}
          className="absolute inset-0 bg-black/50 backdrop-blur-[3px]"
          aria-hidden="true"
        />

        {/* ── Command Palette Modal — Perfectly Centered in Viewport ── */}
        <motion.div
          key="cmd-palette-modal"
          role="dialog"
          aria-label="Command Palette"
          aria-modal="true"
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{
            type: 'spring',
            stiffness: 380,
            damping: 32,
          }}
          className="relative z-10 flex w-[min(640px,94vw)] flex-col overflow-hidden rounded-[10px] border border-border bg-background shadow-2xl dark:shadow-[0_0_50px_rgba(0,0,0,0.6)]"
        >
          {/* ── Title Bar (Terminal Style) ── */}
          <div className="flex shrink-0 items-center justify-between border-b border-border bg-background-secondary px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <div className="flex size-7 items-center justify-center rounded-sm bg-brand/10">
                <SquareTerminal className="size-4 text-brand" strokeWidth={1.8} />
              </div>
              <span className="text-[12px] font-semibold text-foreground">Command Palette</span>
              <span className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[9.5px] font-medium text-success">
                <span className="size-1.5 rounded-full bg-success" />
                Portfolio CLI v3.0
              </span>
            </div>

            {/* Shortcut badge & Close button */}
            <div className="flex items-center gap-2 text-[10px] text-foreground-disabled">
              <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[9px] font-medium text-foreground-secondary">
                Ctrl+K / ⌘K
              </kbd>
              <button
                type="button"
                aria-label="Close command palette"
                onClick={close}
                className="flex items-center rounded-sm p-1 transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <X className="size-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* ── Input Bar with Terminal Prompt Style ── */}
          <form
            onSubmit={handleFormSubmit}
            className="flex shrink-0 items-center gap-2.5 border-b border-border px-4 py-3"
          >
            <span className="shrink-0 font-mono text-[12px] font-semibold text-success select-none">
              →
            </span>
            <span className="shrink-0 font-mono text-[11px] text-foreground-secondary select-none">
              ~/portfolio &gt;
            </span>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
                if (terminalOutput) setTerminalOutput(null);
              }}
              placeholder="Type a command or search (e.g. dev, projects, theme)..."
              className="min-w-0 flex-1 bg-transparent font-mono text-[11px] text-foreground caret-brand outline-none placeholder:text-foreground-disabled"
              autoComplete="off"
              spellCheck={false}
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedIndex(0);
                  inputRef.current?.focus();
                }}
                className="text-[10px] text-foreground-disabled hover:text-foreground"
              >
                Clear
              </button>
            )}
          </form>

          {/* ── Filter Tabs Bar ── */}
          <div className="flex items-center gap-1 border-b border-border bg-card/40 px-3 py-1.5">
            {(['all', 'Navigation', 'Terminal Commands', 'Quick Actions'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={activeTab === tab}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedIndex(0);
                  inputRef.current?.focus();
                }}
                className={`rounded-sm px-2.5 py-1 text-[10px] font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-brand/10 text-brand'
                    : 'text-foreground-secondary hover:text-foreground'
                }`}
              >
                {tab === 'all' ? 'All Commands' : tab}
              </button>
            ))}
          </div>

          {/* ── Main Body: Terminal Output Mode OR Command Items List ── */}
          <div
            ref={listRef}
            className="max-h-[340px] min-h-[220px] overflow-y-auto p-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-border"
          >
            {terminalOutput ? (
              /* Inline Terminal Log Viewer */
              <div className="rounded-md border border-border bg-background-secondary p-3 font-mono text-[11px]">
                <div className="mb-2 flex items-center justify-between border-b border-border pb-1.5">
                  <span className="text-brand font-semibold">Output Terminal Log</span>
                  <button
                    type="button"
                    onClick={() => {
                      setTerminalOutput(null);
                      inputRef.current?.focus();
                    }}
                    className="text-[9.5px] text-foreground-secondary hover:text-foreground"
                  >
                    ← Back to list
                  </button>
                </div>
                <div className="space-y-1">
                  {terminalOutput.map((line) => {
                    if (line.type === 'blank') return <div key={line.id} className="h-1.5" />;
                    const colorClass =
                      line.type === 'success'
                        ? 'text-success font-medium'
                        : line.type === 'info'
                          ? 'text-brand font-medium'
                          : line.type === 'error'
                            ? 'text-error font-medium'
                            : line.type === 'section'
                              ? 'text-foreground font-semibold'
                              : line.type === 'item'
                                ? 'text-foreground-secondary pl-2'
                                : 'text-foreground';
                    return (
                      <div key={line.id} className={`leading-relaxed ${colorClass}`}>
                        {line.content}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : filteredItems.length === 0 ? (
              /* Empty state */
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <SquareTerminal
                  className="mb-2 size-8 text-foreground-disabled"
                  strokeWidth={1.5}
                />
                <p className="text-[11px] font-medium text-foreground">
                  No matching commands found
                </p>
                <p className="mt-1 text-[10px] text-foreground-disabled">
                  Try typing &quot;dev&quot;, &quot;help&quot;, &quot;projects&quot; or
                  &quot;theme&quot;
                </p>
              </div>
            ) : (
              /* Filtered Command Items List */
              <div className="space-y-1">
                {filteredItems.map((item, index) => {
                  const isSelected = index === activeSelectedIndex;
                  const { Icon } = item;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-palette-command-item
                      data-selected={isSelected}
                      onClick={() => handleExecute(item)}
                      onFocus={() => setSelectedIndex(index)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex w-full items-center gap-3 rounded-[6px] px-3 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'bg-brand/10 text-foreground ring-1 ring-brand/30'
                          : 'hover:bg-accent/60 text-foreground-secondary hover:text-foreground'
                      }`}
                    >
                      {/* Square Icon Container */}
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-[6px] transition-colors ${
                          isSelected
                            ? 'bg-brand text-white'
                            : 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-500 dark:text-indigo-400'
                        }`}
                      >
                        <Icon className="size-[17px]" strokeWidth={1.8} />
                      </span>

                      {/* Title & Subtitle */}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11px] font-semibold leading-tight text-foreground">
                          {item.title}
                        </span>
                        <span className="block truncate text-[9.5px] leading-tight text-foreground-secondary">
                          {item.subtitle}
                        </span>
                      </span>

                      {/* Badges & Shortcuts */}
                      <span className="flex shrink-0 items-center gap-1.5">
                        {item.badge && (
                          <span className="rounded-[4px] bg-accent px-1.5 py-0.5 text-[8.5px] font-medium text-foreground-secondary">
                            {item.badge}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Footer Bar ── */}
          <div className="flex items-center justify-between border-t border-border bg-background-secondary px-4 py-2 font-mono text-[9.5px] text-foreground-disabled">
            <div className="flex items-center gap-3">
              {!terminalOutput && (
                <>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-card px-1 py-0.5 text-[8.5px]">
                      ↑↓
                    </kbd>{' '}
                    navigate
                  </span>
                  <span>·</span>
                </>
              )}
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-card px-1 py-0.5 text-[8.5px]">
                  ↵
                </kbd>{' '}
                {terminalOutput ? 'back to commands' : 'select'}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-card px-1 py-0.5 text-[8.5px]">
                  ESC
                </kbd>{' '}
                {terminalOutput ? 'back' : 'exit'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <CornerDownLeft className="size-3 text-brand" />
              <span>Execute command</span>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
