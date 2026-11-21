import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Next.js Workspace | Skills',
  description: 'Full-stack framework workspace details for Next.js',
};

export default function NextjsWorkspacePage() {
  return <SkillDetailView category="frontend" skillKey="nextjs" />;
}
