import AfterEffectsGallery from '@/components/skills/AfterEffectsGallery';
import SkillDetailView from '@/components/skills/SkillDetailView';
import { getAfterEffectsGalleryProjects } from '@/data/skills/aftereffects-gallery';

export const metadata = {
  title: 'After Effects & Premiere Pro | Skills',
  description: 'Video editing and motion graphics workspace details',
};

export default async function AfterEffectsWorkspacePage() {
  const projects = await getAfterEffectsGalleryProjects();

  return (
    <div className="h-full w-full overflow-y-auto">
      <SkillDetailView category="design" skillKey="after-effects" fillViewport={false} />
      <AfterEffectsGallery projects={projects} />
    </div>
  );
}
