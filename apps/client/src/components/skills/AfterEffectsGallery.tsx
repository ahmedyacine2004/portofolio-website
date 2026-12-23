'use client';

import type { AfterEffectsGalleryProject } from '@/data/skills/aftereffects-gallery';
import { LazyVideo } from './LazyVideo';

export default function AfterEffectsGallery({
  projects,
}: {
  projects: AfterEffectsGalleryProject[];
}) {
  const mediaCount = projects.reduce((total, project) => total + project.media.length, 0);

  return (
    <section
      aria-labelledby="after-effects-gallery-title"
      className="mx-2 mt-3 rounded-[8px] border border-border/50 bg-card p-4 sm:mx-3 md:p-5"
    >
      <header className="mb-4 flex items-end justify-between gap-3 border-b border-border/40 pb-3">
        <div>
          <p className="font-mono text-[9px] font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
            Selected work
          </p>
          <h2
            id="after-effects-gallery-title"
            className="mt-1 font-sans text-lg font-bold tracking-tight"
          >
            After Effects Project Gallery
          </h2>
        </div>
        <span className="rounded-full border border-border/50 px-2 py-1 font-sans text-[10px] text-muted-foreground">
          {projects.length} projects · {mediaCount} clips
        </span>
      </header>

      <div className="w-full" style={{ columns: 'clamp(150px, 20vw, 220px)', columnGap: '0.5rem' }}>
        {projects.map((project) => (
          <article
            key={project.id}
            className="mb-2 inline-block w-full overflow-hidden rounded-[8px] border border-border/40 bg-background"
            style={{ breakInside: 'avoid' }}
          >
            <h3 className="px-2 pt-2 font-sans text-xs font-semibold tracking-tight text-foreground">
              {project.title}
            </h3>
            <div className="mt-1 grid bg-background">
              {project.media.map((media) => (
                <div key={media.src} className="relative min-w-0 overflow-hidden bg-muted">
                  <LazyVideo src={media.src} label={`${project.title} - ${media.label}`} />
                  <span className="absolute bottom-1 left-1 max-w-[calc(100%-0.5rem)] truncate rounded border border-border/50 bg-background/90 px-1 py-0.5 font-sans text-[9px] text-foreground shadow-sm">
                    {media.label}
                  </span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
