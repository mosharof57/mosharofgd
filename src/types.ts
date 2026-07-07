export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  liveUrl: string;
  behanceUrl: string;
  projectType?: string;
  tools?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface Skill {
  name: string;
  percentage: number;
  level: string;
  category?: 'software' | 'conceptual';
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  type: 'experience' | 'education';
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  period: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  quote: string;
  rating: number;
}
