'use client';

import { ArrowUpRight, CalendarDays, ChevronLeft, Clock3 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import algerieTelecomLogo from '@/assets/images/experience/internships/Logo_Algérie_Télécom.png';
import somiphosLogo from '@/assets/images/experience/internships/somiphos-logo.png';
import { useTranslation } from '@/hooks/use-translation';

const INTERNSHIPS = [
  {
    id: 'somiphos',
    translationPrefix: 'somiphosMilestone',
    logo: somiphosLogo,
    href: '/experience/somiphos',
  },
  {
    id: 'algerie-telecom',
    translationPrefix: 'algerieTelecomMilestone',
    logo: algerieTelecomLogo,
    href: '/experience/algerie-telecom',
  },
] as const;

export default function InternshipsPage() {
  const { t } = useTranslation();

  return (
    <div className="h-full w-full overflow-y-auto rounded-[8px] border border-border/60 bg-[var(--color-bg-primary)] p-4 font-inter text-[var(--color-text-primary)] shadow-xs">
      <div className="mb-5 flex items-center gap-1.5 text-[10px] font-semibold text-muted-foreground">
        <Link
          href="/experience"
          aria-label={t('internshipsPage.backToExperience', 'Back to experience')}
          className="flex size-5 items-center justify-center rounded-[4px] border border-border/60 bg-[var(--color-bg-secondary)] transition-colors hover:text-foreground"
        >
          <ChevronLeft className="size-3" />
        </Link>
        <span>{t('internshipsPage.breadcrumb', 'Experience / Internships')}</span>
      </div>

      <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-foreground md:text-3xl">
            {t('internshipsPage.title', 'Internships')}
          </h1>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {t('internshipsPage.subtitle', 'Internship details')}
          </p>
        </div>
        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-[10px] font-bold text-blue-600 dark:text-blue-400">
          {INTERNSHIPS.length} {t('internshipsPage.counterBadge', 'internships')}
        </span>
      </header>

      <section
        aria-label={t('internshipsPage.title', 'Internships')}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {INTERNSHIPS.map((internship) => {
          const company = t(
            `${internship.translationPrefix}.title`,
            internship.id === 'somiphos' ? 'SOMIPHOS' : 'Algérie Télécom',
          );
          const internshipType = t(
            `${internship.translationPrefix}.typeValue`,
            internship.id === 'somiphos' ? 'Integration Internship' : 'Early Level Internship',
          );
          const period = t(
            `${internship.translationPrefix}.periodValue`,
            internship.id === 'somiphos' ? 'Jun 2025 – Jul 2025' : 'Jul 2024',
          );
          const duration = t(
            `${internship.translationPrefix}.durationValue`,
            internship.id === 'somiphos' ? '2 months' : '1 month',
          );

          return (
            <article
              key={internship.id}
              className="flex flex-col justify-between rounded-[8px] border border-border/60 bg-[var(--color-bg-secondary)] p-4 shadow-2xs"
            >
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-[8px] border border-border/60 bg-white p-2">
                    <Image
                      src={internship.logo}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold text-foreground">{company}</h2>
                    <p className="mt-0.5 text-[10px] font-medium text-muted-foreground">
                      {internshipType}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-2 rounded-[6px] border border-border/50 bg-[var(--color-bg-primary)] p-3">
                  <div>
                    <dt className="flex items-center gap-1 text-[9px] font-semibold text-muted-foreground">
                      <CalendarDays className="size-3" />
                      {t('internshipsPage.periodLabel', 'Period')}
                    </dt>
                    <dd className="mt-1 text-[10px] font-semibold text-foreground">{period}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1 text-[9px] font-semibold text-muted-foreground">
                      <Clock3 className="size-3" />
                      {t('internshipsPage.durationLabel', 'Duration')}
                    </dt>
                    <dd className="mt-1 text-[10px] font-semibold text-foreground">{duration}</dd>
                  </div>
                </dl>
              </div>

              <Link
                href={internship.href}
                className="mt-4 flex items-center justify-between border-t border-border/50 pt-3 text-[10px] font-bold text-primary transition-colors hover:text-primary/80"
              >
                <span>{t('internshipsPage.viewDetails', 'View details')}</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </article>
          );
        })}
      </section>
    </div>
  );
}
