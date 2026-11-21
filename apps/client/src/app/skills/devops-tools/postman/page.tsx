import SkillDetailView from '@/components/skills/SkillDetailView';

export const metadata = {
  title: 'Postman Workspace | Skills',
  description: 'API testing and collaboration workspace details',
};

export default function PostmanWorkspacePage() {
  return <SkillDetailView category="devops-tools" skillKey="postman" />;
}
