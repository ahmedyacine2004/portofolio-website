'use client';

import Image from 'next/image';

type BlenderMedia = {
  src: string;
  type: 'image' | 'video';
  label: string;
};

type BlenderProject = {
  title: string;
  media: BlenderMedia[];
};

function BlenderVideo({ media, projectTitle }: { media: BlenderMedia; projectTitle: string }) {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      className="block bg-muted"
      aria-label={`${projectTitle} - ${media.label}`}
      style={{
        width: '100%',
        height: 'auto',
      }}
    >
      <source src={media.src} type="video/mp4" />
    </video>
  );
}

const blenderProjects: BlenderProject[] = [
  {
    title: 'Robot',
    media: [{ src: '/blender/01 ROBOT Project/ROBOT.png', type: 'image', label: 'Final Render' }],
  },
  {
    title: 'Bowling',
    media: [
      { src: '/blender/02  BOWLING/VIDEO W AUDIO.mp4', type: 'video', label: 'Video with Audio' },
    ],
  },
  {
    title: 'Donut',
    media: [{ src: '/blender/03 DONUT/DONUT.png', type: 'image', label: 'Final Render' }],
  },
  {
    title: 'Tea Cup',
    media: [{ src: '/blender/04 TEA CUP/FINAL RESULT.png', type: 'image', label: 'Final Result' }],
  },
  {
    title: 'UV Mapping',
    media: [
      { src: '/blender/05 UV Mapping/FINAR RENDER.png', type: 'image', label: 'Final Render' },
    ],
  },
  {
    title: 'To Do',
    media: [
      { src: '/blender/06 TO DO/render landscape.png', type: 'image', label: 'Landscape Render' },
      { src: '/blender/06 TO DO/render.png', type: 'image', label: 'Render' },
      { src: '/blender/06 TO DO/thumbnail.png', type: 'image', label: 'Thumbnail' },
    ],
  },
  {
    title: 'Headphone',
    media: [
      { src: '/blender/07 HEADPHONE/render v1 enhanced.png', type: 'image', label: 'V1 Enhanced' },
      { src: '/blender/07 HEADPHONE/render v1.png', type: 'image', label: 'V1' },
      { src: '/blender/07 HEADPHONE/render v2.png', type: 'image', label: 'V2' },
    ],
  },
  {
    title: 'Chips Bag',
    media: [
      { src: '/blender/08 CHIPS BAG/render result.png', type: 'image', label: 'Render Result' },
    ],
  },
  {
    title: 'T-Shirt',
    media: [
      { src: '/blender/09 T-SHIRT/render result.png', type: 'image', label: 'Render Result' },
    ],
  },
  {
    title: 'Lhalebo',
    media: [
      { src: '/blender/10 LHALEBO/Final animation.mp4', type: 'video', label: 'Final Animation' },
      { src: '/blender/10 LHALEBO/Render Result 01.png', type: 'image', label: 'Render Result' },
    ],
  },
  {
    title: 'Beauty Cream',
    media: [
      { src: '/blender/11 BEAUTY CREAM/FINAL RESULT.png', type: 'image', label: 'Final Result' },
    ],
  },
  {
    title: 'Whey Protein',
    media: [
      {
        src: '/blender/12 WHEY PROTEIN/RENDER RESULT ENHANCED.png',
        type: 'image',
        label: 'Enhanced Render',
      },
      { src: '/blender/12 WHEY PROTEIN/RENDER RESULT.png', type: 'image', label: 'Render' },
    ],
  },
  {
    title: 'T-Rex VFX',
    media: [
      { src: '/blender/13 T-REX VFX/VIDEO FIRST VFX.mp4', type: 'video', label: 'First VFX' },
    ],
  },
  {
    title: 'Egypt Mall',
    media: [
      { src: '/blender/14 EGYPT MALL/FINAL RESULT.mp4', type: 'video', label: 'Final Result' },
      { src: '/blender/14 EGYPT MALL/MALL MASR VIDEO 1.mp4', type: 'video', label: 'Mall Video 1' },
    ],
  },
  {
    title: 'Metro Can VFX',
    media: [
      { src: '/blender/15 METRO CAN VFX/Final Result.mp4', type: 'video', label: 'Final Result' },
    ],
  },
  {
    title: 'Bazooka Cairo Tower',
    media: [
      {
        src: '/blender/16 BAZOOKA CAIRO TOWER/Cairo Tower Footage.mp4',
        type: 'video',
        label: 'Cairo Tower Footage',
      },
    ],
  },
  {
    title: 'Roll Up VFX',
    media: [
      { src: '/blender/17 Roll UP VFX/FINAL RESULT.mp4', type: 'video', label: 'Final Result' },
    ],
  },
  {
    title: 'Helicopter',
    media: [
      { src: '/blender/18 HELLICOPTER/FINAL RESULT.mp4', type: 'video', label: 'Final Result' },
    ],
  },
  {
    title: 'Cheat and Diet Billboard',
    media: [
      {
        src: '/blender/19 CHEAT AND DIET BILLBOARD INFLATE VFX/FINAL RESULT.mp4',
        type: 'video',
        label: 'Inflate VFX',
      },
    ],
  },
  {
    title: 'Small iPhones',
    media: [
      { src: '/blender/20 SAMALL IPHONES/FINAL RESULT.mp4', type: 'video', label: 'Final Result' },
    ],
  },
];

export default function BlenderGallery() {
  return (
    <section
      aria-labelledby="blender-gallery-title"
      className="mx-2 mt-3 rounded-[8px] border border-border/50 bg-card p-4 sm:mx-3 md:p-5"
    >
      <header className="mb-4 flex items-end justify-between gap-3 border-b border-border/40 pb-3">
        <div>
          <p className="font-mono text-[9px] font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
            Selected work
          </p>
          <h2
            id="blender-gallery-title"
            className="mt-1 font-sans text-lg font-bold tracking-tight"
          >
            Blender Project Gallery
          </h2>
        </div>
        <span className="rounded-full border border-border/50 px-2 py-1 font-sans text-[10px] text-muted-foreground">
          {blenderProjects.length} projects
        </span>
      </header>

      <div className="w-full" style={{ columns: 'clamp(150px, 20vw, 220px)', columnGap: '0.5rem' }}>
        {blenderProjects.map((project) => (
          <article
            key={project.title}
            className="mb-2 inline-block w-full overflow-hidden rounded-[8px] border border-border/40 bg-background"
            style={{ breakInside: 'avoid' }}
          >
            <h3 className="px-2 pt-2 font-sans text-xs font-semibold tracking-tight text-foreground">
              {project.title}
            </h3>
            <div
              className="mt-1 grid bg-background"
              style={{
                gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
                gap: '3px',
              }}
            >
              {project.media.map((media) => (
                <div
                  key={media.src}
                  className="relative flex min-w-0 items-center justify-center overflow-hidden bg-muted"
                  style={{ gridColumn: media.type === 'video' ? '1 / -1' : 'auto' }}
                >
                  {media.type === 'image' ? (
                    <Image
                      src={media.src}
                      alt={`${project.title} - ${media.label}`}
                      width={1200}
                      height={900}
                      sizes="(min-width: 1280px) 20vw, 150px"
                      className="block"
                      style={{
                        width: '100%',
                        height: 'auto',
                      }}
                    />
                  ) : (
                    <BlenderVideo media={media} projectTitle={project.title} />
                  )}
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
