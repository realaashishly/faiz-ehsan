export type ServiceType = 'video' | 'gallery' | 'website';

export interface Project {
  id: string;
  number: string;
  title: string;
  client: string;
  type: ServiceType; // Logic for detail view
  description: string;
  thumbnail: string;
  heroImage: string;
  images: string[];
  videoUrl?: string; // For video type
  websiteUrl?: string; // For website type
  stats?: { label: string; value: string }[];
}

export type ViewState = 'list' | 'detail';