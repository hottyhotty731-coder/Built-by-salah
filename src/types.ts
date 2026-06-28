export interface Project {
  id: string;
  projectName: string;
  clientName?: string;
  description: string;
  websiteUrl: string;
  thumbnailUrl: string;
  techTags: string[];
  completionDate?: string;
  featured: boolean;
  order: number;
}
