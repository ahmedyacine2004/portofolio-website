export interface MetricItem {
  label: string;
  value: string;
  icon: string;
}

export interface ApplicationItem {
  id: string;
  title: string;
  description: string;
  status: string;
  badge: string;
}

export interface BuildGridItem {
  label: string;
  icon: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface PercentageItem {
  label: string;
  percentage: number;
}

export interface FrontendWorkspaceData {
  skillName: string;
  header: {
    title: string;
    subtitle: string;
    description: string;
    metrics: MetricItem[];
  };
  proficiency: number;
  whyILove: string[];
  applications: ApplicationItem[];
  whatIBuild: BuildGridItem[];
  impactAndStats: StatItem[];
  techStack: string[];
  toolkit: PercentageItem[];
  coreStrengths: string[];
  technicalStrengths: PercentageItem[];
}
