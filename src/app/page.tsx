import { getPosts, getProjects } from "@/lib/store";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);
  const locations = Array.from(new Set(projects.map((p) => p.location)));

  return (
    <HomeClient
      featuredProjects={displayProjects}
      latestPosts={posts.slice(0, 3)}
      locations={locations}
    />
  );
}
