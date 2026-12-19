import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/store";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";
import { SITE_CONFIG } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.name} | ${project.location}`,
    description: `${project.overview} RERA: ${project.reraNumber}. Developed by ${SITE_CONFIG.companyName}.`,
    openGraph: {
      title: `${project.name} — ${SITE_CONFIG.companyName}`,
      description: project.overview,
      images: [project.galleryImages[0] || "/images/hero-residence.jpg"],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
