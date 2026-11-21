import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Blender Workspace | Skills',
  description: '3D modeling and animation workspace details',
};

export default function BlenderWorkspacePage() {
  return <SkillDetailView category="design" skillKey="blender" />;
}
