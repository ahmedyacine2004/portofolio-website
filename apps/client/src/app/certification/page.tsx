'use client';

import { Award, Lock } from 'lucide-react';

import { useTranslation } from '@/hooks/use-translation';

export default function CertificationPage() {
  const { t } = useTranslation();

  return (
    <div className="flex h-full w-full flex-col gap-3 p-3 font-inter">
      <header className="flex items-center justify-between border-b border-border/40 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-[6px] bg-muted text-muted-foreground grayscale">
            <Award className="size-4" />
          </div>
          <div>
            <h1 className="font-inter text-[25px] font-bold leading-tight text-[var(--color-text-primary)] max-md:text-[20px] max-md:leading-none">
              {t('certificationsPage.title', 'Certifications')}
            </h1>
            <p className="text-[9px] leading-tight text-[var(--color-text-secondary)]">
              {t('certificationsPage.subtitle', 'Locked')}
            </p>
          </div>
        </div>
        <Lock aria-hidden="true" className="size-4 text-muted-foreground" />
      </header>

      <section
        aria-describedby="certifications-working-message"
        aria-labelledby="certifications-locked-title"
        className="relative min-h-72 flex-1 overflow-hidden rounded-[8px] border border-border/60 bg-[var(--color-bg-primary)]"
        role="status"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none grid h-full min-h-72 grid-cols-1 gap-3 p-4 opacity-30 grayscale blur-[1px] sm:grid-cols-2"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="min-h-36 rounded-[8px] border border-border/60 bg-[var(--color-bg-secondary)] p-4"
            >
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/2 rounded bg-muted" />
                  <div className="h-2 w-1/3 rounded bg-muted" />
                </div>
              </div>
              <div className="mt-5 space-y-2">
                <div className="h-2 w-full rounded bg-muted" />
                <div className="h-2 w-4/5 rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-background/50 p-4 backdrop-blur-[2px]">
          <div className="max-w-lg rounded-[8px] border border-border/60 bg-background/95 p-8 text-center shadow-lg">
            <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Lock aria-hidden="true" className="size-5" />
            </div>
            <h2
              id="certifications-locked-title"
              className="font-beni text-4xl font-bold leading-snug text-foreground"
            >
              {t('certificationsPage.lockedTitle', 'Certifications locked')}
            </h2>
            <p
              id="certifications-working-message"
              className="mt-3 font-inter text-sm leading-relaxed text-muted-foreground"
            >
              {t(
                'certificationsPage.workingMessage',
                "I'm currently working toward earning certifications. This section will be updated when I have real credentials to share.",
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
