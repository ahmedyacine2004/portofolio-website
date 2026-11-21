import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Git Workspace | Skills',
  description: 'Version control and collaboration workspace details',
};

export default function GitWorkspacePage() {
  return <SkillDetailView category="devops-tools" skillKey="git" />;
}
