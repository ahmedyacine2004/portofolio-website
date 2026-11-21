import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Render Workspace | Skills',
  description: 'Deployment and hosting workspace details',
};

export default function RenderWorkspacePage() {
  return <SkillDetailView category="devops-tools" skillKey="render" />;
}
