export type SimpleSkillIcon =
  | 'code'
  | 'layers'
  | 'terminal'
  | 'palette'
  | 'server'
  | 'box'
  | 'mongodb'
  | 'postgresql'
  | 'workflow'
  | 'cloud';

export interface SimpleSkill {
  name: string;
  icon: SimpleSkillIcon;
}

export const simpleSkills: SimpleSkill[] = [
  { name: 'React', icon: 'code' },
  { name: 'Next.js', icon: 'layers' },
  { name: 'TypeScript', icon: 'terminal' },
  { name: 'Tailwind CSS', icon: 'palette' },
  { name: 'Node.js', icon: 'server' },
  { name: 'NestJS', icon: 'box' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Figma', icon: 'workflow' },
  { name: 'Docker', icon: 'cloud' },
];
