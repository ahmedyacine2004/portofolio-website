import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Photoshop Workspace | Skills',
  description: 'Digital compositing, photo manipulation, and visual editing workspace details',
};

export default function PhotoshopWorkspacePage() {
  return <SkillDetailView category="design" skillKey="photoshop" />;
}
