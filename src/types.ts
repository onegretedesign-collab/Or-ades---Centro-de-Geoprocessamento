export interface Project {
  id: string;
  title: string;
  titleEn: string;
  category: "reforestation" | "gis" | "education" | "planning";
  description: string;
  descriptionEn: string;
  longDescription: string;
  longDescriptionEn: string;
  impact: string;
  impactEn: string;
  status: "active" | "completed";
  year: string;
  imageUrl: string;
  stats: { label: string; value: string }[];
}

export interface DocumentItem {
  id: string;
  title: string;
  titleEn: string;
  category: "report" | "map" | "article" | "book";
  author: string;
  year: string;
  size: string;
  description: string;
  descriptionEn: string;
  downloadUrl: string;
}

export interface NewsItem {
  id: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  content: string;
  contentEn: string;
  date: string;
  category: string;
  categoryEn: string;
  imageUrl: string;
  readTime: string;
}

export interface TeamMember {
  name: string;
  role: string;
  roleEn: string;
  bio: string;
  bioEn: string;
  imageUrl: string;
  email?: string;
}
