export interface GalleryImage {
  url: string;
  title: string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  isModal?: boolean;
  madeWithAI?: boolean;
  fullDescription?: string;
  features?: string[];
  imageUrl: string;
  projectUrl?: string;
  gallery?: GalleryImage[];
}
