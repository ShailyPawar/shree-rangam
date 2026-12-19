import { promises as fs } from "fs";
import path from "path";
import { BlogPost, DatabaseSchema, Enquiry, Project } from "./types";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

const INITIAL_DATA: DatabaseSchema = {
  projects: [
    {
      id: "proj-1",
      slug: "project-placeholder-apartments",
      name: "Shree Rangam Residences (Sample)",
      status: "Ongoing",
      type: "Apartments",
      location: "Prime Residential Zone",
      priceLabel: "Price on Request",
      budgetMinLakhs: 60,
      budgetMaxLakhs: 120,
      sizesLabel: "1,250 – 1,850 Sq. Ft.",
      bhkOrPlotConfig: "2 & 3 BHK Apartments",
      reraNumber: "RERA-REG-001",
      overview:
        "Spacious family apartments designed with cross-ventilation, landscaped podium gardens, and dedicated clubhouse facilities.",
      highlights: [
        "[Highlight 1: Vastu-compliant layout placeholder]",
        "[Highlight 2: Proximity to schools & hospitals placeholder]",
        "[Highlight 3: Earthquake-resistant RCC structure placeholder]",
        "[Highlight 4: Rainwater harvesting & solar common lighting placeholder]",
      ],
      amenities: [
        "Clubhouse & Lounge",
        "Swimming Pool",
        "Landscaped Gardens",
        "Children's Play Area",
        "24x7 Security & CCTV",
        "Fitness Centre",
        "Covered Car Parking",
        "Power Backup",
      ],
      floorPlans: [
        {
          label: "[Unit Type A — 2 BHK Placeholder]",
          size: "[X,XXX Sq. Ft. Placeholder]",
          facing: "[East / North Placeholder]",
          image: "/images/hero-residence.jpg",
        },
        {
          label: "[Unit Type B — 3 BHK Placeholder]",
          size: "[X,XXX Sq. Ft. Placeholder]",
          facing: "[East / West Placeholder]",
          image: "/images/clubhouse-amenities.jpg",
        },
      ],
      constructionUpdates: [
        {
          date: "[Month Year Placeholder]",
          milestone: "[Superstructure / Slab Work Placeholder]",
          status: "[In Progress Placeholder]",
        },
        {
          date: "[Month Year Placeholder]",
          milestone: "[Foundation & Plinth Placeholder]",
          status: "[Completed Placeholder]",
        },
      ],
      galleryImages: [
        "/images/hero-residence.jpg",
        "/images/clubhouse-amenities.jpg",
        "/images/modern-kitchen.jpg",
        "/images/rooftop-sky-lounge.jpg",
        "/images/landscaped-park.jpg",
      ],
      videoTourUrl: "",
      featured: true,
      createdAt: "2026-01-10T00:00:00.000Z",
    },
    {
      id: "proj-2",
      slug: "project-placeholder-villas",
      name: "Shree Rangam Villas (Sample)",
      status: "Upcoming",
      type: "Villas",
      location: "Greenbelt Corridor",
      priceLabel: "Price on Request",
      budgetMinLakhs: 130,
      budgetMaxLakhs: 240,
      sizesLabel: "2,400 – 3,600 Sq. Ft.",
      bhkOrPlotConfig: "3 & 4 BHK Villas",
      reraNumber: "RERA-REG-002",
      overview:
        "Low-density gated villa enclave featuring private lawns, wide internal avenues, and curated community spaces.",
      highlights: [
        "[Highlight 1: Private garden & terrace placeholder]",
        "[Highlight 2: Gated 3-tier security placeholder]",
        "[Highlight 3: Wide tree-lined internal roads placeholder]",
        "[Highlight 4: Underground cabling & utilities placeholder]",
      ],
      amenities: [
        "Clubhouse & Lounge",
        "Swimming Pool",
        "Jogging Track",
        "Landscaped Gardens",
        "24x7 Security & CCTV",
        "Multipurpose Hall",
      ],
      floorPlans: [
        {
          label: "[Villa Type A — 4 BHK Placeholder]",
          size: "[X,XXX Sq. Ft. Placeholder]",
          facing: "[North / East Placeholder]",
          image: "/images/villa-project.jpg",
        },
      ],
      constructionUpdates: [
        {
          date: "[Month Year Placeholder]",
          milestone: "[Site Development & Approvals Placeholder]",
          status: "[Upcoming Placeholder]",
        },
      ],
      galleryImages: [
        "/images/villa-project.jpg",
        "/images/landscaped-park.jpg",
        "/images/modern-kitchen.jpg",
        "/images/clubhouse-amenities.jpg",
      ],
      videoTourUrl: "",
      featured: true,
      createdAt: "2026-02-15T00:00:00.000Z",
    },
    {
      id: "proj-3",
      slug: "project-placeholder-plots",
      name: "Shree Rangam Enclave Plots (Sample)",
      status: "Completed",
      type: "Plots",
      location: "Highway Growth Corridor",
      priceLabel: "Price on Request",
      budgetMinLakhs: 35,
      budgetMaxLakhs: 75,
      sizesLabel: "1,000 – 2,200 Sq. Ft.",
      bhkOrPlotConfig: "Residential NA Plots",
      reraNumber: "RERA-REG-003",
      overview:
        "Clear-title residential plots with ready infrastructure, concrete roads, street lighting, and landscaped parks.",
      highlights: [
        "[Highlight 1: Clear title & immediate registration placeholder]",
        "[Highlight 2: Ready water & electricity lines placeholder]",
        "[Highlight 3: Gated entrance archway placeholder]",
      ],
      amenities: [
        "Landscaped Gardens",
        "24x7 Security & CCTV",
        "Jogging Track",
        "Children's Play Area",
      ],
      floorPlans: [
        {
          label: "[Plot Layout Master Plan Placeholder]",
          size: "[X,XXX – X,XXX Sq. Ft. Placeholder]",
          facing: "[Multiple Facings Placeholder]",
          image: "/images/commercial-plaza.jpg",
        },
      ],
      constructionUpdates: [
        {
          date: "[Month Year Placeholder]",
          milestone: "[All Infrastructure & Handover Placeholder]",
          status: "[Completed Placeholder]",
        },
      ],
      galleryImages: [
        "/images/commercial-plaza.jpg",
        "/images/landscaped-park.jpg",
        "/images/construction-elevation.jpg",
        "/images/villa-project.jpg",
      ],
      videoTourUrl: "",
      featured: true,
      createdAt: "2025-08-20T00:00:00.000Z",
    },
    {
      id: "proj-4",
      slug: "project-placeholder-commercial",
      name: "[Project Name 4 — Commercial Plaza]",
      status: "Ongoing",
      type: "Commercial",
      location: "[Location 1, CITY]",
      priceLabel: "[Price Range Placeholder]",
      budgetMinLakhs: 50,
      budgetMaxLakhs: 180,
      sizesLabel: "[XXX – X,XXX Sq. Ft. Retail & Office Placeholder]",
      bhkOrPlotConfig: "[Showrooms & Office Suites Placeholder]",
      reraNumber: "[RERA REG. NO. PLACEHOLDER 4]",
      overview:
        "[Project overview placeholder: High-visibility commercial destination with double-height retail frontage, ample visitor parking, and modern office suites.]",
      highlights: [
        "[Highlight 1: Main road frontage placeholder]",
        "[Highlight 2: High-speed elevators & power backup placeholder]",
        "[Highlight 3: Dedicated visitor parking placeholder]",
      ],
      amenities: [
        "24x7 Security & CCTV",
        "Covered Car Parking",
        "Power Backup",
        "High-Speed Elevators",
      ],
      floorPlans: [
        {
          label: "[Retail / Office Floor Plate Placeholder]",
          size: "[XXX – X,XXX Sq. Ft. Placeholder]",
          facing: "[Road Facing Placeholder]",
          image: "/images/commercial-plaza.jpg",
        },
      ],
      constructionUpdates: [
        {
          date: "[Month Year Placeholder]",
          milestone: "[Facade & MEP Works Placeholder]",
          status: "[In Progress Placeholder]",
        },
      ],
      galleryImages: [
        "/images/commercial-plaza.jpg",
        "/images/hero-residence.jpg",
      ],
      videoTourUrl: "",
      featured: false,
      createdAt: "2026-03-01T00:00:00.000Z",
    },
  ],
  posts: [
    {
      id: "post-1",
      slug: "project-launch-placeholder",
      title: "[News / Launch Title Placeholder 1]",
      category: "Launch",
      date: "[Date Placeholder]",
      excerpt:
        "[Short summary placeholder about an upcoming residential launch or milestone by Shree Rangam Group in [CITY, STATE].]",
      content:
        "[Full article content placeholder. Replace this with your official press release, project launch details, event highlights, or homebuying guide for families in [CITY, STATE].]\n\n[Paragraph 2 placeholder: Key highlights, RERA compliance details, and community vision.]",
      image: "/images/hero-residence.jpg",
      author: "Shree Rangam Editorial",
    },
    {
      id: "post-2",
      slug: "homebuyer-guide-rera-checklist",
      title: "[Article Title Placeholder 2 — RERA & Homebuying Checklist]",
      category: "Article",
      date: "[Date Placeholder]",
      excerpt:
        "[Short summary placeholder covering essential legal checks, RERA verification, and home loan preparation for Indian homebuyers.]",
      content:
        "[Full article content placeholder. Educate prospective buyers on checking RERA registration numbers, carpet area definitions, sanctioned plans, and bank approvals before booking a home.]",
      image: "/images/villa-project.jpg",
      author: "Shree Rangam Editorial",
    },
    {
      id: "post-3",
      slug: "community-event-placeholder",
      title: "[Event Title Placeholder 3 — Site Milestone & Family Meet]",
      category: "Event",
      date: "[Date Placeholder]",
      excerpt:
        "[Short summary placeholder about a foundation ceremony, key handover event, or homeowner community gathering.]",
      content:
        "[Full event report placeholder. Share photos, quotes from families, and construction milestone achievements.]",
      image: "/images/clubhouse-amenities.jpg",
      author: "Shree Rangam Editorial",
    },
  ],
  enquiries: [],
};

let memoryFallback: DatabaseSchema | null = null;

async function ensureDbFile(): Promise<DatabaseSchema> {
  if (memoryFallback) return memoryFallback;
  try {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    const raw = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(raw) as DatabaseSchema;
  } catch {
    try {
      await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
      await fs.writeFile(DB_PATH, JSON.stringify(INITIAL_DATA, null, 2), "utf-8");
    } catch {
      memoryFallback = structuredClone(INITIAL_DATA);
      return memoryFallback;
    }
    return structuredClone(INITIAL_DATA);
  }
}

export async function readDb(): Promise<DatabaseSchema> {
  return ensureDbFile();
}

export async function writeDb(data: DatabaseSchema): Promise<void> {
  try {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
    memoryFallback = null;
  } catch {
    memoryFallback = structuredClone(data);
  }
}

export async function getProjects(): Promise<Project[]> {
  const db = await readDb();
  return db.projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const db = await readDb();
  return db.projects.find((p) => p.slug === slug);
}

export async function upsertProject(project: Project): Promise<Project> {
  const db = await readDb();
  const idx = db.projects.findIndex((p) => p.id === project.id || p.slug === project.slug);
  if (idx >= 0) {
    db.projects[idx] = project;
  } else {
    db.projects.unshift(project);
  }
  await writeDb(db);
  return project;
}

export async function deleteProject(id: string): Promise<boolean> {
  const db = await readDb();
  const before = db.projects.length;
  db.projects = db.projects.filter((p) => p.id !== id);
  if (db.projects.length === before) return false;
  await writeDb(db);
  return true;
}

export async function getPosts(): Promise<BlogPost[]> {
  const db = await readDb();
  return db.posts;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const db = await readDb();
  return db.posts.find((p) => p.slug === slug);
}

export async function upsertPost(post: BlogPost): Promise<BlogPost> {
  const db = await readDb();
  const idx = db.posts.findIndex((p) => p.id === post.id || p.slug === post.slug);
  if (idx >= 0) {
    db.posts[idx] = post;
  } else {
    db.posts.unshift(post);
  }
  await writeDb(db);
  return post;
}

export async function deletePost(id: string): Promise<boolean> {
  const db = await readDb();
  const before = db.posts.length;
  db.posts = db.posts.filter((p) => p.id !== id);
  if (db.posts.length === before) return false;
  await writeDb(db);
  return true;
}

export async function getEnquiries(): Promise<Enquiry[]> {
  const db = await readDb();
  return db.enquiries;
}

export async function addEnquiry(enquiry: Enquiry): Promise<Enquiry> {
  const db = await readDb();
  db.enquiries.unshift(enquiry);
  await writeDb(db);
  return enquiry;
}
