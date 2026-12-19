import { NextRequest, NextResponse } from "next/server";
import { deleteProject, getProjects, upsertProject } from "@/lib/store";
import { Project } from "@/lib/types";

const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || "shreerangam2026";

function isAuthorized(req: NextRequest): boolean {
  return req.headers.get("x-admin-passcode") === ADMIN_PASSCODE;
}

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<Project>;
    if (!body.name || !body.location || !body.type || !body.status) {
      return NextResponse.json(
        { error: "Name, location, type, and status are required." },
        { status: 400 }
      );
    }

    const slug =
      body.slug?.trim() ||
      body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") ||
      `project-${Date.now()}`;

    const project: Project = {
      id: body.id || `proj-${Date.now()}`,
      slug,
      name: body.name.trim(),
      status: body.status,
      type: body.type,
      location: body.location.trim(),
      priceLabel: body.priceLabel?.trim() || "[Price Placeholder]",
      budgetMinLakhs: Number(body.budgetMinLakhs) || 50,
      budgetMaxLakhs: Number(body.budgetMaxLakhs) || 150,
      sizesLabel: body.sizesLabel?.trim() || "[Size Placeholder]",
      bhkOrPlotConfig: body.bhkOrPlotConfig?.trim() || "[Configuration Placeholder]",
      reraNumber: body.reraNumber?.trim() || "[RERA REGISTRATION NUMBER]",
      overview: body.overview?.trim() || "[Project overview placeholder]",
      highlights: Array.isArray(body.highlights) && body.highlights.length > 0
        ? body.highlights
        : ["[Project highlight placeholder]"],
      amenities: Array.isArray(body.amenities) && body.amenities.length > 0
        ? body.amenities
        : ["24x7 Security & CCTV", "Landscaped Gardens"],
      floorPlans: Array.isArray(body.floorPlans) && body.floorPlans.length > 0
        ? body.floorPlans
        : [
            {
              label: "[Floor Plan Placeholder]",
              size: body.sizesLabel || "[Size Placeholder]",
              facing: "[Facing Placeholder]",
              image: "/images/hero-residence.jpg",
            },
          ],
      constructionUpdates:
        Array.isArray(body.constructionUpdates) && body.constructionUpdates.length > 0
          ? body.constructionUpdates
          : [
              {
                date: "[Date Placeholder]",
                milestone: "[Milestone Placeholder]",
                status: body.status,
              },
            ],
      galleryImages:
        Array.isArray(body.galleryImages) && body.galleryImages.length > 0
          ? body.galleryImages
          : ["/images/hero-residence.jpg"],
      videoTourUrl: body.videoTourUrl || "",
      featured: Boolean(body.featured),
      createdAt: body.createdAt || new Date().toISOString(),
    };

    const saved = await upsertProject(project);
    return NextResponse.json({ project: saved });
  } catch {
    return NextResponse.json({ error: "Failed to save project" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  const ok = await deleteProject(id);
  return NextResponse.json({ deleted: ok });
}
