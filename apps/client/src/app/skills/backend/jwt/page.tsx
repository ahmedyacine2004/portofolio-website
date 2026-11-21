import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'JWT Workspace | Skills',
  description: 'Token-based authentication workspace details',
};

export default function JWTWorkspacePage() {
  return <SkillDetailView category="backend" skillKey="jwt" />;
}
