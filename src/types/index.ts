export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string | Date;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage?: string | null;
  published: boolean;
  authorId: string;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  client: string;
  problem: string;
  solution: string;
  technology: string;
  impact: string;
  coverImage?: string | null;
  published: boolean;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  company?: string | null;
  message: string;
  read: boolean;
  createdAt: string | Date;
}

export interface Subscriber {
  id: string;
  email: string;
  active: boolean;
  createdAt: string | Date;
}

export interface DashboardStats {
  totalContacts: number;
  unreadContacts: number;
  totalPosts: number;
  publishedPosts: number;
  totalCaseStudies: number;
  totalSubscribers: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export interface BlogFormData {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  published: boolean;
}

export interface CaseStudyFormData {
  title: string;
  client: string;
  problem: string;
  solution: string;
  technology: string;
  impact: string;
  published: boolean;
}
