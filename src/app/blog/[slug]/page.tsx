import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-600 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to News & Blog</span>
      </Link>

      <div className="mt-6 flex items-center gap-3 text-xs font-semibold text-gold-600">
        <span>{post.category}</span>
        <span>•</span>
        <span className="text-slate-500">{post.date}</span>
        <span>•</span>
        <span className="text-slate-500">By {post.author}</span>
      </div>

      <h1 className="mt-3 font-serif text-3xl font-bold text-navy-900 sm:text-5xl">
        {post.title}
      </h1>

      <div className="mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mt-8 space-y-4 text-base leading-relaxed text-slate-700 whitespace-pre-line">
        {post.content}
      </div>
    </article>
  );
}
