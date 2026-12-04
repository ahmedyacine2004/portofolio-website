'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Code2,
  LayoutGrid,
  X,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { ExperienceSecondarySidebar } from '@/components/layout/secondary/experience-secondary-sidebar';
import { useTranslation } from '@/hooks/use-translation';

interface OverviewCard {
  title: string;
  description: string;
  badge: string;
  href: string;
  icon: LucideIcon;
  accentClass: string;
  iconBgClass: string;
  textColorClass: string;
}

export default function ExperienceWorkspacePage() {
  const { t } = useTranslation();
  const [isExperienceSidebarOpen, setIsExperienceSidebarOpen] = useState(false);

  const overviewCards: OverviewCard[] = useMemo(
    () => [
      {
        title: t('experiencePage.education'),
        description: t('experiencePage.educationDesc'),
        badge: t('experiencePage.openSection'),
        href: '/experience/education',
        icon: BookOpen,
        accentClass: 'border-t-emerald-500 hover:border-emerald-600',
        iconBgClass: 'bg-emerald-500 text-white',
        textColorClass: 'text-emerald-600 dark:text-emerald-400',
      },
      {
        title: t('experiencePage.internships'),
        description: t('experiencePage.internshipsDesc'),
        badge: t('experiencePage.openSection'),
        href: '/experience/internships',
        icon: Briefcase,
        accentClass: 'border-t-sky-500 hover:border-sky-600',
        iconBgClass: 'bg-sky-500 text-white',
        textColorClass: 'text-sky-600 dark:text-sky-400',
      },
      {
        title: t('experiencePage.project'),
        description: t('experiencePage.projectDesc'),
        badge: t('experiencePage.openSection'),
        href: '/experience/consultify',
        icon: Code2,
        accentClass: 'border-t-violet-600 hover:border-violet-700',
        iconBgClass: 'bg-violet-600 text-white',
        textColorClass: 'text-violet-600 dark:text-violet-400',
      },
    ],
    [t],
  );
  return (
    <div
      className="h-full w-full overflow-y-auto rounded-sm bg-background p-3 space-y-6 text-foreground shadow-gray-300 dark:shadow-[0_0_5px_rgba(255,255,255,0.015)] font-inter select-none"
      style={{ fontFamily: 'var(--font-inter), sans-serif' }}
    >
      <div className="flex items-center justify-between lg:hidden">
        <span className="font-inter text-[10px] font-bold uppercase text-[var(--color-text-primary)]">
          {t('experiencePage.title')}
        </span>
        <button
          type="button"
          onClick={() => setIsExperienceSidebarOpen(true)}
          aria-label="Open experience navigation"
          className="flex h-7 shrink-0 items-center gap-1.5 rounded-xs bg-background px-2 text-[9px] font-semibold text-[var(--color-text-primary)] shadow-gray-300 transition-colors hover:bg-muted dark:shadow-[0_0_5px_rgba(255,255,255,0.015)]"
        >
          <LayoutGrid className="size-3.5" strokeWidth={1.8} />
          <span>Experience</span>
        </button>
      </div>

      <AnimatePresence>
        {isExperienceSidebarOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExperienceSidebarOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(event) => event.stopPropagation()}
              className="h-full w-[82%] max-w-[340px] overflow-y-auto bg-background p-3 shadow-2xl md:w-[360px]"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground-secondary">
                  Experience
                </span>
                <button
                  type="button"
                  onClick={() => setIsExperienceSidebarOpen(false)}
                  aria-label="Close experience navigation"
                  className="flex size-7 items-center justify-center text-foreground"
                >
                  <X className="size-3.5" strokeWidth={2} />
                </button>
              </div>
              <div className="[&_aside]:!h-auto [&_aside]:!w-full [&_aside]:!rounded-[4px] [&_aside]:!p-0 [&_aside]:!shadow-none">
                <ExperienceSecondarySidebar />
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-[6px] bg-blue-500 text-white shadow-sm shadow-blue-500/20 lg:size-9">
            <Briefcase className="size-4 lg:size-5" />
          </div>
          <div className="space-y-0.5">
            <h1
              className="font-inter text-[25px] font-bold leading-tight text-[var(--color-text-primary)] max-md:text-[20px] max-md:leading-none"
              style={{ fontFamily: 'var(--font-inter), sans-serif' }}
            >
              {t('experiencePage.title')}
            </h1>
            <p className="text-[9px] leading-tight text-[var(--color-text-secondary)]">
              {t('experiencePage.summary')}
            </p>
          </div>
        </div>
      </header>

      <section className="space-y-3">
        <h2
          className="text-sm font-bold text-foreground"
          style={{ fontFamily: 'var(--font-inter), sans-serif' }}
        >
          {t('experiencePage.overviewTitle')}
        </h2>
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          {t('experiencePage.overviewDescription')}
        </p>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {overviewCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.06, duration: 0.4 }}
                className={`flex flex-col justify-between rounded-sm bg-background p-4 shadow-gray-300 dark:shadow-[0_0_5px_rgba(255,255,255,0.015)] border-t-4 transition-all hover:shadow-md border-x border-b border-border/40 ${card.accentClass}`}
              >
                <div>
                  <div
                    className={`flex size-8 items-center justify-center rounded-xs ${card.iconBgClass}`}
                  >
                    <Icon className="size-4" strokeWidth={1.8} />
                  </div>

                  <h3
                    className="mt-3 text-sm font-bold text-foreground"
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-border/40 pt-2.5">
                  <Link
                    href={card.href}
                    className={`flex items-center justify-between text-[11px] font-bold ${card.textColorClass} transition-colors group`}
                  >
                    <span>{card.badge}</span>
                    <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
