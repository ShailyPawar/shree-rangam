export type ProjectStatus = "Ongoing" | "Completed" | "Upcoming";
export type ProjectType = "Apartments" | "Villas" | "Plots" | "Commercial";

export interface FloorPlan {
  label: string;
  size: string;
  facing: string;
  image: string;
}

export interface ConstructionUpdate {
  date: string;
  milestone: string;
  status: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  status: ProjectStatus;
  type: ProjectType;
  location: string;
  priceLabel: string;
  budgetMinLakhs: number;
  budgetMaxLakhs: number;
  sizesLabel: string;
  bhkOrPlotConfig: string;
  reraNumber: string;
  overview: string;
  highlights: string[];
  amenities: string[];
  floorPlans: FloorPlan[];
  constructionUpdates: ConstructionUpdate[];
  galleryImages: string[];
  videoTourUrl: string;
  featured: boolean;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: "Article" | "Event" | "Launch";
  date: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
}

export interface Enquiry {
  id: string;
  type: "General" | "Project" | "SiteVisit" | "Brochure" | "Career";
  name: string;
  phone: string;
  email: string;
  projectInterest: string;
  message: string;
  visitDate?: string;
  visitTime?: string;
  createdAt: string;
}

export interface DatabaseSchema {
  projects: Project[];
  posts: BlogPost[];
  enquiries: Enquiry[];
}
