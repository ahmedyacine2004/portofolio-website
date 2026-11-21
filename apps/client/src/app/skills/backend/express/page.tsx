import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Express.js Workspace | Skills',
  description: 'Lightweight web framework workspace details',
};

export default function ExpressWorkspacePage() {
  return <SkillDetailView category="backend" skillKey="expressjs" />;
}
