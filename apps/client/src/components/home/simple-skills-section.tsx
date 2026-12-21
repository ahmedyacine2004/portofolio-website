'use client';

import {
  SiDocker,
  SiFigma,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import { motion, useReducedMotion } from 'motion/react';

import { simpleSkills, type SimpleSkillIcon } from '@/data/simple-skills';

const skillIcons: Record<SimpleSkillIcon, IconType> = {
  code: SiReact,
  layers: SiNextdotjs,
  terminal: SiTypescript,
  palette: SiTailwindcss,
  server: SiNodedotjs,
  box: SiNestjs,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  workflow: SiFigma,
  cloud: SiDocker,
};

export function SimpleSkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  const skillCards = (isDuplicate: boolean) =>
    simpleSkills.map(({ name, icon }) => {
      const Icon = skillIcons[icon];

      return (
        <li
          key={`${isDuplicate ? 'duplicate' : 'primary'}-${name}`}
          className="flex w-40 shrink-0 items-center gap-3 rounded-[8px] border border-border bg-card px-4 py-4 shadow-sm sm:w-48"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[8px] border border-primary/15 bg-primary/10 text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold text-foreground-secondary">{name}</span>
        </li>
      );
    });

  return (
    <section
      id="skills"
      aria-labelledby="simple-skills-title"
      className="scroll-mt-20 border-y border-border/70 bg-background-secondary/35"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-8">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
            Technologies and tools
          </p>
          <h2
            id="simple-skills-title"
            className="font-beni text-4xl uppercase leading-none sm:text-5xl"
          >
            Skills
          </h2>
        </div>

        <div
          role="region"
          aria-label="Technology skills ticker"
          className="relative overflow-hidden py-2"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background-secondary/35 to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background-secondary/35 to-transparent sm:w-20"
          />
          <motion.div
            className="flex w-max"
            animate={prefersReducedMotion ? undefined : { x: ['0%', '-50%'] }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 28, ease: 'linear', repeat: Number.POSITIVE_INFINITY }
            }
          >
            <ul className="flex shrink-0 gap-3 pr-3">{skillCards(false)}</ul>
            <ul aria-hidden="true" className="flex shrink-0 gap-3 pr-3">
              {skillCards(true)}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
