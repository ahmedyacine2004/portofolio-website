import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Node.js Workspace | Skills',
  description: 'JavaScript runtime workspace details',
};

export default function NodeJSWorkspacePage() {
  return <SkillDetailView category="backend" skillKey="nodejs" />;
}
