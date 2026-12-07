export type Project = {
  slug: string;
  title: string;
  category: string;
  date: string;
  context?: string;
  grade?: string;
  description: string;
  technologies: string[];
  featured?: boolean;
  coverImage?: string;
};
