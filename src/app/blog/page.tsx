import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPosts } from "@/lib/store";
import { SITE_CONFIG } from "@/lib/config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog, News & Launches",
  description: `Latest articles, real estate guides, events, and project launches from ${SITE_CONFIG.companyName}.`,
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div>
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Stories & Updates
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            News, Events & Homebuyer Guides
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Stay informed about new project launches, RERA insights, and
            community events by {SITE_CONFIG.companyName}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="aspect-[16/9] bg-slate-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-gold-600">
                  <span>{post.category}</span>
                  <span>•</span>
                  <span className="text-slate-500">{post.date}</span>
                </div>
                <h2 className="mt-2 font-serif text-xl font-bold text-navy-900">
                  <Link href={`/blog/${post.slug}`} className="hover:text-gold-600">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm text-slate-600">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-600"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
