import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Docker & Kubernetes Workspace | Skills',
  description: 'Containerization and orchestration workspace details',
};

export default function DockerKubernetesWorkspacePage() {
  return <SkillDetailView category="devops-tools" skillKey="docker" />;
}
