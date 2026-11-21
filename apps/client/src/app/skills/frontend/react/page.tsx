import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'ReactJS Workspace | Skills',
  description: 'Frontend workspace details for ReactJS',
};

export default function ReactWorkspacePage() {
  return <SkillDetailView category="frontend" skillKey="react" />;
}
