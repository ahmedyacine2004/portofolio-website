import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Illustrator Workspace | Skills',
  description: 'Vector design and illustration workspace details',
};

export default function IllustratorWorkspacePage() {
  return <SkillDetailView category="design" skillKey="illustrator" />;
}
