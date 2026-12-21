'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';

import type { SimpleScrollStory } from '@/data/simple-scroll-stories';

const SimpleScroll3DCanvas = dynamic(() => import('@/components/home/simple-scroll-3d-canvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
      Loading 3D scene…
    </div>
  ),
});

interface SimpleScroll3DTransitionProps {
  story: SimpleScrollStory;
}

export function SimpleScroll3DTransition({ story }: SimpleScroll3DTransitionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isNearView = useInView(sectionRef, { once: true, margin: '1000px 0px' });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const introOpacity = useTransform(scrollYProgress, [0, 0.07, 0.17, 0.24], [0, 1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.07, 0.17, 0.24], [24, 0, 0, -24]);
  const introBlur = useTransform(
    scrollYProgress,
    [0, 0.07, 0.17, 0.24],
    ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(10px)'],
  );
  const chapterOneOpacity = useTransform(scrollYProgress, [0.18, 0.25, 0.38, 0.45], [0, 1, 1, 0]);
  const chapterOneY = useTransform(scrollYProgress, [0.18, 0.25, 0.38, 0.45], [24, 0, 0, -24]);
  const chapterOneBlur = useTransform(
    scrollYProgress,
    [0.18, 0.25, 0.38, 0.45],
    ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(10px)'],
  );
  const chapterTwoOpacity = useTransform(scrollYProgress, [0.41, 0.48, 0.62, 0.69], [0, 1, 1, 0]);
  const chapterTwoY = useTransform(scrollYProgress, [0.41, 0.48, 0.62, 0.69], [24, 0, 0, -24]);
  const chapterTwoBlur = useTransform(
    scrollYProgress,
    [0.41, 0.48, 0.62, 0.69],
    ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(10px)'],
  );
  const chapterThreeOpacity = useTransform(scrollYProgress, [0.66, 0.73, 0.88, 0.96], [0, 1, 1, 0]);
  const chapterThreeY = useTransform(scrollYProgress, [0.66, 0.73, 0.88, 0.96], [24, 0, 0, -24]);
  const chapterThreeBlur = useTransform(
    scrollYProgress,
    [0.66, 0.73, 0.88, 0.96],
    ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(10px)'],
  );

  return (
    <section
      ref={sectionRef}
      aria-label={story.intro.title}
      className="relative h-[300vh] border-y border-border/70"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-background">
        <div className="absolute inset-0">
          {isNearView && (
            <SimpleScroll3DCanvas
              progress={scrollYProgress}
              reducedMotion={Boolean(prefersReducedMotion)}
              model={story.model}
            />
          )}
        </div>
        <motion.div
          style={{ opacity: introOpacity, y: introY, filter: introBlur }}
          className="pointer-events-none absolute inset-x-0 bottom-[8svh] z-10 px-5 text-center sm:px-8"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
            {story.intro.eyebrow}
          </p>
          <h2 className="font-beni mt-3 text-4xl uppercase leading-none sm:text-6xl">
            {story.intro.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-foreground-secondary">
            {story.intro.body}
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: chapterOneOpacity, y: chapterOneY, filter: chapterOneBlur }}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 px-5 text-center sm:px-8"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
            {story.chapters[0].eyebrow}
          </p>
          <h3 className="font-beni mt-3 text-3xl uppercase leading-none sm:text-5xl">
            {story.chapters[0].title}
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-foreground-secondary">
            {story.chapters[0].body}
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: chapterTwoOpacity, y: chapterTwoY, filter: chapterTwoBlur }}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 px-5 text-center sm:px-8"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
            {story.chapters[1].eyebrow}
          </p>
          <h3 className="font-beni mt-3 text-3xl uppercase leading-none sm:text-5xl">
            {story.chapters[1].title}
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-foreground-secondary">
            {story.chapters[1].body}
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: chapterThreeOpacity, y: chapterThreeY, filter: chapterThreeBlur }}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 px-5 text-center sm:px-8"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
            {story.chapters[2].eyebrow}
          </p>
          <h3 className="font-beni mt-3 text-3xl uppercase leading-none sm:text-5xl">
            {story.chapters[2].title}
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-foreground-secondary">
            {story.chapters[2].body}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
