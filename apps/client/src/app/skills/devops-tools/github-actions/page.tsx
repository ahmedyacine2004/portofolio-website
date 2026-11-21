import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'GitHub Actions Workspace | Skills',
  description: 'CI/CD workflow automation workspace details',
};

export default function GitHubActionsWorkspacePage() {
  return <SkillDetailView category="devops-tools" skillKey="github-actions" />;
}
