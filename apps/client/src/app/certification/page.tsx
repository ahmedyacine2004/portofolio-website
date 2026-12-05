'use client';

import Image from 'next/image';
import { Award } from 'lucide-react';

import { certifications } from '@/data/certifications';
import { useTranslation } from '@/hooks/use-translation';

export default function CertificationPage() {
  const { t } = useTranslation();

  return (
    <div className="flex h-full w-full flex-col gap-3 p-3 font-inter">
      <header className="flex items-center justify-between border-b border-border/40 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-[6px] bg-primary/10 text-primary">
            <Award className="size-4" />
          </div>
          <div>
            <h1 className="font-inter text-[25px] font-bold leading-tight text-[var(--color-text-primary)] max-md:text-[20px]">
              {t('certificationsPage.title', 'Certifications')}
            </h1>
            <p className="text-[9px] leading-tight text-[var(--color-text-secondary)]">
              {certifications.length} verified credentials
            </p>
          </div>
        </div>
      </header>

      <section
        aria-label="Certification credentials"
        className="grid min-h-72 flex-1 grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2 xl:grid-cols-3"
      >
        {certifications.map((certificate) => (
          <article
            key={certificate.title}
            className="flex min-h-44 flex-col rounded-[8px] border border-border/60 bg-[var(--color-bg-primary)] p-3"
          >
            <div className="relative min-h-32 flex-1 overflow-hidden rounded-[6px] border border-border/50 bg-white">
              <Image
                src={certificate.image}
                alt={`${certificate.title} certificate`}
                fill
                className="object-contain"
                sizes="(max-width: 640px) 90vw, (max-width: 1280px) 50vw, 33vw"
              />
            </div>
            <div className="pt-3">
              <p className="text-[9px] font-bold uppercase tracking-wider text-primary">
                {certificate.provider}
              </p>
              <h2 className="mt-1 text-sm font-bold leading-tight text-foreground">
                {certificate.title}
              </h2>
              <p className="mt-1 text-[9px] text-muted-foreground">{certificate.issued}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
