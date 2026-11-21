import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Figma Workspace | Skills',
  description: 'UI/UX design tool workspace details',
};

export default function FigmaWorkspacePage() {
  return <SkillDetailView category="design" skillKey="figma" />;
}
