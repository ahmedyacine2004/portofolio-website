import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'NestJS Workspace | Skills',
  description: 'Enterprise backend framework workspace details',
};

export default function NestJSWorkspacePage() {
  return <SkillDetailView category="backend" skillKey="nestjs" />;
}
