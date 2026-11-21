import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Vercel Workspace | Skills',
  description: 'Serverless deployment platform workspace details',
};

export default function VercelWorkspacePage() {
  return <SkillDetailView category="devops-tools" skillKey="vercel" />;
}
