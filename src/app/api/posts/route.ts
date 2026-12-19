import { NextRequest, NextResponse } from "next/server";
import { deletePost, getPosts, upsertPost } from "@/lib/store";
import { BlogPost } from "@/lib/types";

const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || "shreerangam2026";

function isAuthorized(req: NextRequest): boolean {
  return req.headers.get("x-admin-passcode") === ADMIN_PASSCODE;
}

export async function GET() {
  const posts = await getPosts();
  return NextResponse.json({ posts });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<BlogPost>;
    if (!body.title || !body.excerpt) {
      return NextResponse.json(
        { error: "Title and excerpt are required." },
        { status: 400 }
      );
    }

    const slug =
      body.slug?.trim() ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") ||
      `post-${Date.now()}`;

    const post: BlogPost = {
      id: body.id || `post-${Date.now()}`,
      slug,
      title: body.title.trim(),
      category: body.category || "Article",
      date: body.date?.trim() || "[Date Placeholder]",
      excerpt: body.excerpt.trim(),
      content: body.content?.trim() || body.excerpt.trim(),
      image: body.image?.trim() || "/images/hero-residence.jpg",
      author: body.author?.trim() || "Shree Rangam Editorial",
    };

    const saved = await upsertPost(post);
    return NextResponse.json({ post: saved });
  } catch {
    return NextResponse.json({ error: "Failed to save post" }, { status: 400 });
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
  const ok = await deletePost(id);
  return NextResponse.json({ deleted: ok });
}
