import type { Metadata } from "next";
import { Suspense } from "react";
import { getProjects } from "@/lib/store";
import { ProjectsClient } from "@/components/ProjectsClient";
import { SITE_CONFIG } from "@/lib/config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects — Ongoing, Completed & Upcoming",
  description: `Explore residential apartments, luxury villas, plots, and commercial projects by ${SITE_CONFIG.companyName} in ${SITE_CONFIG.cityState}.`,
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            {SITE_CONFIG.companyName} Portfolio
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Our Projects
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Explore Ongoing, Completed, and Upcoming RERA-registered
            developments across {SITE_CONFIG.cityState}.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-slate-500">
            Loading projects...
          </div>
        }
      >
        <ProjectsClient projects={projects} />
      </Suspense>
    </div>
  );
}
