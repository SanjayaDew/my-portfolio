export type ProjectCategory =
  | "UI/UX Design"
  | "Web Development"
  | "Mobile Application Development"
  | "Multimedia Projects"
  | "Game Development";

export type ProjectType = "Personal Project" | "Academic Group Project" | "Academic Project";

export interface ProjectMedia {
  type: "image" | "video";
  src: string;
  alt: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  type: ProjectType;
  year: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  technologies: string[];
  features: string[];
  contributions?: string[];
  gallery: ProjectMedia[];
  links: ProjectLink[];
  featured?: boolean;
}
