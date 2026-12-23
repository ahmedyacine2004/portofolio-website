import SkillDetailView from '@/components/skills/SkillDetailView';
import BlenderGallery from '@/components/skills/BlenderGallery';

export const metadata = {
  title: 'Blender Workspace | Skills',
  description: '3D modeling and animation workspace details',
};

export default function BlenderWorkspacePage() {
  return (
    <div className="h-full w-full overflow-y-auto">
      <SkillDetailView category="design" skillKey="blender" fillViewport={false} />
      <BlenderGallery />
    </div>
  );
}
