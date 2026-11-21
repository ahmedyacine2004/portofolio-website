import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Docker Workspace | Skills',
  description: 'Containerization platform workspace details',
};

export default function DockerWorkspacePage() {
  return <SkillDetailView category="devops-tools" skillKey="docker" />;
}
