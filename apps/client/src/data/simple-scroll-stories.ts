export interface SimpleScrollChapter {
  eyebrow: string;
  title: string;
  body: string;
}

export interface SimpleScrollModel {
  path: string;
  scale: number;
  rotation: readonly [number, number, number];
  position: readonly [number, number, number];
  hiddenObjects?: readonly string[];
}

export interface SimpleScrollStory {
  intro: {
    eyebrow: string;
    title: string;
    body: string;
  };
  chapters: readonly [SimpleScrollChapter, SimpleScrollChapter, SimpleScrollChapter];
  model: SimpleScrollModel;
}

export const simpleScrollStories = {
  heroToWork: {
    model: {
      path: '/models/story/supplied/alienware-laptop.glb',
      scale: 0.5,
      rotation: [0.08, 0.18, 0],
      position: [0, 0.15, 0],
      hiddenObjects: ['1111111111111'],
    },
    intro: {
      eyebrow: 'The beginning',
      title: 'Curiosity became a craft',
      body: 'My journey started with a desire to understand how digital things work.',
    },
    chapters: [
      {
        eyebrow: '01 · Curiosity',
        title: 'I kept asking why',
        body: 'I explored software, visual design, and the connection between them.',
      },
      {
        eyebrow: '02 · Learning',
        title: 'I built a strong foundation',
        body: 'Computer science gave me structure, logic, and a way to solve problems.',
      },
      {
        eyebrow: '03 · Craft',
        title: 'I learned to build',
        body: 'Code and design became one process for creating useful experiences.',
      },
    ],
  },
  workToSkills: {
    model: {
      path: '/models/story/supplied/motherboard.glb',
      scale: 0.35,
      rotation: [0.08, -0.22, 0],
      position: [0, -0.15, 0],
    },
    intro: {
      eyebrow: 'Selected work',
      title: 'Every project begins with a problem',
      body: 'The goal is to turn a real need into a clear and useful product.',
    },
    chapters: [
      {
        eyebrow: '01 · Understand',
        title: 'Find the real challenge',
        body: 'I start by clarifying users, constraints, and the outcome that matters.',
      },
      {
        eyebrow: '02 · Shape',
        title: 'Give the idea a language',
        body: 'Interface, flow, and visual direction make the product easier to understand.',
      },
      {
        eyebrow: '03 · Build',
        title: 'Turn the plan into reality',
        body: 'Reusable components and reliable systems carry the idea to production.',
      },
    ],
  },
  skillsToExperience: {
    model: {
      path: '/models/story/supplied/robot-playground.glb',
      scale: 0.9,
      rotation: [0.06, 0.3, 0],
      position: [0, 0.05, 0],
    },
    intro: {
      eyebrow: 'My toolkit',
      title: 'Skills work best together',
      body: 'Frontend, backend, data, and design support one complete product.',
    },
    chapters: [
      {
        eyebrow: '01 · Interface',
        title: 'Create clear experiences',
        body: 'React, Next.js, TypeScript, and responsive design shape the user journey.',
      },
      {
        eyebrow: '02 · Systems',
        title: 'Make the product reliable',
        body: 'Node.js, NestJS, APIs, and databases give the interface a strong foundation.',
      },
      {
        eyebrow: '03 · Visuals',
        title: 'Keep every detail coherent',
        body: 'Figma and visual design align the experience from first screen to final detail.',
      },
    ],
  },
  experienceToEducation: {
    model: {
      path: '/models/story/supplied/desktop-pc.glb',
      scale: 0.56,
      rotation: [0.02, -0.16, 0],
      position: [0, -0.15, 0],
    },
    intro: {
      eyebrow: 'Real-world experience',
      title: 'Learning moved into practice',
      body: 'Internships connected my technical knowledge with real teams and deadlines.',
    },
    chapters: [
      {
        eyebrow: '01 · Internships',
        title: 'Work inside real environments',
        body: 'Industrial IT and telecommunications showed me how systems operate in practice.',
      },
      {
        eyebrow: '02 · Contribute',
        title: 'Support the team',
        body: 'I worked on useful improvements, technical tasks, and shared workflows.',
      },
      {
        eyebrow: '03 · Deliver',
        title: 'Create measurable outcomes',
        body: 'The work became more than code: it became a clear result for people.',
      },
    ],
  },
  educationToCertifications: {
    model: {
      path: '/models/story/supplied/keyboard.glb',
      scale: 0.1,
      rotation: [0.02, 0.24, 0],
      position: [0, -0.1, 0],
    },
    intro: {
      eyebrow: 'Education',
      title: 'A foundation that keeps growing',
      body: 'My studies gave me the structure to keep learning beyond the classroom.',
    },
    chapters: [
      {
        eyebrow: '01 · Foundation',
        title: 'Learn to solve problems',
        body: 'Computer science trained my logic, analysis, and approach to complex systems.',
      },
      {
        eyebrow: '02 · Engineering',
        title: 'Go deeper into technology',
        body: 'ESTIN expanded my knowledge of software engineering and modern development.',
      },
      {
        eyebrow: '03 · Growth',
        title: 'Keep moving forward',
        body: 'Every project adds a new lesson, tool, and better way to build.',
      },
    ],
  },
  certificationsToAbout: {
    model: {
      path: '/models/story/supplied/mouse.glb',
      scale: 0.0028,
      rotation: [0.08, -0.18, 0],
      position: [0, 0.1, 0],
    },
    intro: {
      eyebrow: 'The next milestone',
      title: 'Progress is built through proof',
      body: 'I value real work, steady improvement, and credentials earned with purpose.',
    },
    chapters: [
      {
        eyebrow: '01 · Practice',
        title: 'Build before you label',
        body: 'Projects and professional work remain the strongest proof of capability.',
      },
      {
        eyebrow: '02 · Certification',
        title: 'Work toward recognition',
        body: 'I am preparing for certifications that match my skills and career direction.',
      },
      {
        eyebrow: '03 · Progress',
        title: 'Stay ready for the next step',
        body: 'The goal is continuous growth, not simply collecting titles.',
      },
    ],
  },
  aboutToContact: {
    model: {
      path: '/models/story/supplied/cpu-destruction.glb',
      scale: 24,
      rotation: [0.08, 0.18, 0],
      position: [0, -0.05, 0],
    },
    intro: {
      eyebrow: 'Daily discipline',
      title: 'Progress is built one day at a time',
      body: 'The work grows through focused habits, steady effort, and purposeful decisions.',
    },
    chapters: [
      {
        eyebrow: '01 · Consistency',
        title: 'Keep showing up',
        body: 'Small, intentional actions compound into better products and stronger skills.',
      },
      {
        eyebrow: '02 · Purpose',
        title: 'Build with intention',
        body: 'I connect engineering, visual design, and clear communication around real needs.',
      },
      {
        eyebrow: '03 · Next',
        title: 'Start the next conversation',
        body: 'I am ready to bring this approach to a team and a product that matters.',
      },
    ],
  },
} satisfies Record<string, SimpleScrollStory>;
