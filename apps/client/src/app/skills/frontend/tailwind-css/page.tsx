import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Tailwind CSS Workspace | Skills',
  description: 'Utility-first styling workspace details for Tailwind CSS',
};

export default function TailwindCSSWorkspacePage() {
  return <SkillDetailView category="frontend" skillKey="tailwindcss" />;
}
