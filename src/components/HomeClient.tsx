"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ShieldCheck,
  Clock,
  HeartHandshake,
  Search,
  Quote,
  Calendar,
  Phone,
  Sparkles,
  Camera,
} from "lucide-react";
import { BlogPost, Project } from "@/lib/types";
import { SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "./LanguageContext";
import { useEnquiryModal } from "./EnquiryModalContext";
import { ProjectCard } from "./ProjectCard";
import { FadeInSection, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const SHOWCASE_PHOTOS = [
  {
    src: "/images/hero-residence.jpg",
    title: "Signature High-Rise Residences",
    tag: "Apartments",
  },
  {
    src: "/images/villa-project.jpg",
    title: "Gated Stone-Clad Villas",
    tag: "Villas",
  },
  {
    src: "/images/clubhouse-amenities.jpg",
    title: "Resort Clubhouse & Pool",
    tag: "Amenities",
  },
  {
    src: "/images/rooftop-sky-lounge.jpg",
    title: "Rooftop Sky Lounge & Terrace",
    tag: "Lifestyle",
  },
  {
    src: "/images/landscaped-park.jpg",
    title: "Central Landscaped Park",
    tag: "Greens",
  },
  {
    src: "/images/modern-kitchen.jpg",
    title: "Contemporary Modular Kitchens",
    tag: "Interiors",
  },
  {
    src: "/images/commercial-plaza.jpg",
    title: "Commercial & Plotted Avenue",
    tag: "Commercial",
  },
  {
    src: "/images/construction-elevation.jpg",
    title: "Completed Residential Complex",
    tag: "Delivered",
  },
];

export function HomeClient({
  featuredProjects,
  latestPosts,
  locations,
}: {
  featuredProjects: Project[];
  latestPosts: BlogPost[];
  locations: string[];
}) {
  const router = useRouter();
  const { t } = useLanguage();
  const { openModal } = useEnquiryModal();

  const [searchType, setSearchType] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [searchBudget, setSearchBudget] = useState("");

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchType) params.set("type", searchType);
    if (searchLocation) params.set("location", searchLocation);
    if (searchBudget) params.set("budget", searchBudget);
    router.push(`/projects?${params.toString()}`);
  };

  return (
    <div>
      {/* 1. Full-Screen Hero */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-navy-950 text-white">
        <motion.img
          initial={{ scale: 1.06, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 0.9 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          src="/images/hero-residence.jpg"
          alt="Shree Rangam Group luxury residential development"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/55 to-navy-950/15" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-navy-950/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-400 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              {SITE_CONFIG.cityState} • {SITE_CONFIG.country}
            </span>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.12] text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
              {SITE_CONFIG.tagline}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-100/95 sm:text-lg">
              {SITE_CONFIG.heroSubtext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-lg transition hover:bg-gold-400"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openModal({ mode: "enquiry" })}
                className="inline-flex items-center gap-2 rounded-xl border border-white/50 bg-navy-950/40 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <span>{t.hero.enquireNow}</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Quick Property Search */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-20 mx-auto -mt-10 max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <form
          onSubmit={handleQuickSearch}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6"
        >
          <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-600">
            <Search className="h-4 w-4" />
            <span>{t.search.title}</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t.search.type}
              </label>
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-gold-500"
              >
                <option value="">{t.search.allTypes}</option>
                <option value="Apartments">Apartments</option>
                <option value="Villas">Villas</option>
                <option value="Plots">Plots</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t.search.location}
              </label>
              <select
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-gold-500"
              >
                <option value="">{t.search.allLocations}</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {t.search.budget}
              </label>
              <select
                value={searchBudget}
                onChange={(e) => setSearchBudget(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-gold-500"
              >
                <option value="">{t.search.allBudgets}</option>
                <option value="under-75">Under ₹75 Lakhs</option>
                <option value="75-150">₹75 Lakhs – ₹1.5 Cr</option>
                <option value="above-150">Above ₹1.5 Cr</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                <Search className="h-4 w-4 text-gold-400" />
                <span>{t.search.searchBtn}</span>
              </button>
            </div>
          </div>
        </form>
      </motion.section>

      {/* 3. Featured Projects */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <FadeInSection className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              Shree Rangam Developments
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
              {t.sections.featuredProjects}
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              {t.sections.featuredSubtitle}
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600"
          >
            <span>{t.sections.viewAllProjects}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeInSection>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* 4. Rich Architectural & Lifestyle Photo Showcase */}
      <section className="bg-navy-950 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-400">
                <Camera className="h-3.5 w-3.5" />
                Architectural Gallery
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
                Spaces Crafted for Everyday Joy
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Explore our residences, gated villa avenues, rooftop sky
                lounges, landscaped parks, and contemporary interiors.
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:underline"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeInSection>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SHOWCASE_PHOTOS.map((photo, idx) => (
              <StaggerItem key={idx}>
                <Link
                  href="/gallery"
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-navy-800 bg-navy-900"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="inline-block rounded-full bg-gold-500/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy-950">
                      {photo.tag}
                    </span>
                    <h3 className="mt-1 font-serif text-sm font-bold text-white">
                      {photo.title}
                    </h3>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Why Choose Shree Rangam Group */}
      <section className="bg-ivory py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              Our Promise
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
              {t.sections.whyChooseTitle}
            </h2>
            <p className="mt-3 text-slate-600">{t.sections.whyChooseSubtitle}</p>
          </FadeInSection>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "100% RERA Compliant",
                desc: "Every project is registered with the state RERA authority with clear titles and transparent documentation.",
              },
              {
                icon: Building2,
                title: "Superior Construction",
                desc: "Earthquake-resistant RCC structures, branded fittings, and multi-stage quality audits.",
              },
              {
                icon: Clock,
                title: "Committed Timelines",
                desc: "Milestone-driven project planning focused on timely possession and regular site updates.",
              },
              {
                icon: HeartHandshake,
                title: "Family-First Design",
                desc: "Vastu-conscious layouts, ample natural light, landscaped greens, and safe community spaces.",
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-gold-400">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. Key Numbers */}
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection className="mb-8 text-center">
            <h2 className="font-serif text-2xl font-bold text-gold-400 sm:text-3xl">
              {t.sections.keyNumbersTitle}
            </h2>
          </FadeInSection>
          <StaggerGrid className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
            <StaggerItem>
              <div className="rounded-2xl border border-navy-700 bg-navy-800/50 p-6">
                <div className="font-serif text-4xl font-bold text-gold-400 sm:text-5xl">
                  {SITE_CONFIG.keyNumbers.years}
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wider text-slate-300">
                  Years of Legacy
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl border border-navy-700 bg-navy-800/50 p-6">
                <div className="font-serif text-4xl font-bold text-gold-400 sm:text-5xl">
                  {SITE_CONFIG.keyNumbers.projects}
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wider text-slate-300">
                  Projects Delivered & Ongoing
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl border border-navy-700 bg-navy-800/50 p-6">
                <div className="font-serif text-4xl font-bold text-gold-400 sm:text-5xl">
                  {SITE_CONFIG.keyNumbers.homesDelivered}
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wider text-slate-300">
                  Happy Families
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <FadeInSection className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
            Testimonials
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            {t.sections.testimonialsTitle}
          </h2>
        </FadeInSection>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              quote:
                "From our very first site visit to key handover, Shree Rangam Group maintained complete transparency and delivered our home on schedule.",
              author: "Homeowner Family 1",
              project: "Shree Rangam Residences",
            },
            {
              quote:
                "The landscaped central park, gated security, and thoughtful floor plan make it an ideal community for both children and elders.",
              author: "Homeowner Family 2",
              project: "Shree Rangam Villas",
            },
            {
              quote:
                "Clear RERA documentation and responsive site engineers gave us complete peace of mind throughout construction.",
              author: "Homeowner Family 3",
              project: "Shree Rangam Enclave Plots",
            },
          ].map((item, idx) => (
            <StaggerItem key={idx}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div>
                  <Quote className="h-8 w-8 text-gold-400" />
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {item.quote}
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="font-serif font-bold text-navy-900">
                    {item.author}
                  </div>
                  <div className="text-xs text-slate-500">{item.project}</div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 8. Latest News & Launches */}
      <section className="bg-ivory py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                Updates
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                {t.sections.latestNewsTitle}
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600"
            >
              <span>View All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeInSection>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {latestPosts.map((post) => (
              <StaggerItem key={post.id}>
                <article className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-gold-600">
                      <span>{post.category}</span>
                      <span>•</span>
                      <span className="text-slate-500">{post.date}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-bold text-navy-900">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-gold-600"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-gold-600"
                    >
                      <span>{t.sections.readMore}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. Call-to-Action Banner */}
      <section className="bg-navy-950 py-16 text-white">
        <FadeInSection className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              {t.sections.ctaTitle}
            </h2>
            <p className="mt-3 text-slate-300">{t.sections.ctaSubtitle}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => openModal({ mode: "siteVisit" })}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-lg transition hover:bg-gold-400"
            >
              <Calendar className="h-4 w-4" />
              <span>{t.sections.bookSiteVisit}</span>
            </button>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-gold-400"
            >
              <Phone className="h-4 w-4 text-gold-400" />
              <span>
                {t.sections.callUs}: {SITE_CONFIG.phone}
              </span>
            </a>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
