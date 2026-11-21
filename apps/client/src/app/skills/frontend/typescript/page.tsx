import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'TypeScript Workspace | Skills',
  description: 'Type-safe development workspace details for TypeScript',
};

export default function TypeScriptWorkspacePage() {
  return <SkillDetailView category="frontend" skillKey="typescript" />;
}
