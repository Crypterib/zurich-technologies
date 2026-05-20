export interface StatItem {
  value: string;
  label: string;
}

export interface PillarCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  techStack: string[];
  successMetric: string;
  complexity: 'Standard' | 'Mid-Level' | 'Enterprise';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl?: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialization: string[];
  certifications: string[];
  avatarUrl?: string;
  availability: 'Available' | 'Fully Booked' | 'Consultation Only';
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: {
    stat: string;
    label: string;
  }[];
  beforeVsAfter: {
    metric: string;
    before: string;
    after: string;
    percentImprovement: number;
  };
  techTags: string[];
}

export interface ProjectBrief {
  clientName: string;
  email: string;
  industry: string;
  projectCategory: string;
  budgetRange: string;
  timeline: string;
  description: string;
  featuresNeeded: string[];
}
