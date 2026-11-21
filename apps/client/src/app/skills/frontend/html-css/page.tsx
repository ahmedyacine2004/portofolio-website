import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'HTML & CSS Workspace | Skills',
  description: 'Semantic markup and responsive styling workspace details for HTML & CSS',
};

export default function HTMLCSSWorkspacePage() {
  return <SkillDetailView category="frontend" skillKey="html-css" />;
}
