import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Nginx Workspace | Skills',
  description: 'Web server and reverse proxy workspace details',
};

export default function NginxWorkspacePage() {
  return <SkillDetailView category="devops-tools" skillKey="nginx" />;
}
