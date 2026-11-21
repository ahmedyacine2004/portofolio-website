import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'After Effects & Premiere Pro | Skills',
  description: 'Video editing and motion graphics workspace details',
};

export default function AfterEffectsWorkspacePage() {
  return <SkillDetailView category="design" skillKey="after-effects" />;
}
