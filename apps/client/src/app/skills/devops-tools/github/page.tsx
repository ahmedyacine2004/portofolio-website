import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'GitHub Workspace | Skills',
  description: 'Repository hosting and collaboration workspace details',
};

export default function GitHubWorkspacePage() {
  return <SkillDetailView category="devops-tools" skillKey="github" />;
}
