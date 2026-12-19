"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlayCircle, Camera, Hammer, X, Maximize2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

type GalleryCategory =
  | "All"
  | "Residences & Villas"
  | "Interiors & Amenities"
  | "Site Progress"
  | "Videos";

const GALLERY_ITEMS = [
  {
    id: 1,
    category: "Residences & Villas" as const,
    title: "Signature Residential Tower — Golden Hour",
    image: "/images/hero-residence.jpg",
    caption: "Architectural elevation with landscaped water court",
  },
  {
    id: 2,
    category: "Residences & Villas" as const,
    title: "Contemporary Gated Villas",
    image: "/images/villa-project.jpg",
    caption: "Stone-clad two-story villas with private driveways",
  },
  {
    id: 3,
    category: "Interiors & Amenities" as const,
    title: "Resort Clubhouse & Infinity Pool",
    image: "/images/clubhouse-amenities.jpg",
    caption: "Timber deck lounge and twilight pool pavilion",
  },
  {
    id: 4,
    category: "Interiors & Amenities" as const,
    title: "Rooftop Sky Lounge & Terrace Garden",
    image: "/images/rooftop-sky-lounge.jpg",
    caption: "Evening pergola seating overlooking the city skyline",
  },
  {
    id: 5,
    category: "Interiors & Amenities" as const,
    title: "Central Landscaped Park & Fountain",
    image: "/images/landscaped-park.jpg",
    caption: "Lush walking pathways and family recreation lawns",
  },
  {
    id: 6,
    category: "Interiors & Amenities" as const,
    title: "Contemporary Modular Kitchen & Dining",
    image: "/images/modern-kitchen.jpg",
    caption: "Waterfall marble island and warm wood cabinetry",
  },
  {
    id: 7,
    category: "Site Progress" as const,
    title: "Completed Residential Complex Elevation",
    image: "/images/construction-elevation.jpg",
    caption: "Finished glass balconies and palm-lined driveway",
  },
  {
    id: 8,
    category: "Site Progress" as const,
    title: "Commercial Plaza & Township Avenue",
    image: "/images/commercial-plaza.jpg",
    caption: "Wide arterial avenue and modern glass frontage",
  },
  {
    id: 9,
    category: "Videos" as const,
    title: "Project Walkthrough Video Showcase",
    image: "/images/hero-residence.jpg",
    caption: "Embed YouTube or 360° Virtual Tour link via Admin Panel",
  },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = useState<(typeof GALLERY_ITEMS)[0] | null>(
    null
  );

  const items =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === filter);

  const tabs: GalleryCategory[] = [
    "All",
    "Residences & Villas",
    "Interiors & Amenities",
    "Site Progress",
    "Videos",
  ];

  return (
    <div>
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Visual Showcase
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Project Gallery & Site Progress
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Explore architectural renders, luxury interiors, landscaped
            amenities, and construction milestones across our developments.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                filter === tab
                  ? "bg-navy-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(item)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {item.category === "Videos" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-navy-950/40">
                      <PlayCircle className="h-14 w-14 text-gold-400" />
                    </div>
                  )}
                  <div className="absolute right-3 top-3 rounded-full bg-navy-900/75 p-2 text-white opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {item.category === "Site Progress" ? (
                      <Hammer className="h-3 w-3 text-gold-400" />
                    ) : item.category === "Videos" ? (
                      <PlayCircle className="h-3 w-3 text-gold-400" />
                    ) : (
                      <Camera className="h-3 w-3 text-gold-400" />
                    )}
                    {item.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-lg font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{item.caption}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 text-center text-xs text-slate-500">
          {SITE_CONFIG.disclaimer}
        </p>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="absolute right-3 top-3 z-10 rounded-full bg-navy-900/80 p-2 text-white hover:bg-navy-900"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="max-h-[75vh] w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-serif text-xl font-bold text-navy-900">
                  {lightbox.title}
                </h3>
                <p className="text-sm text-slate-600">{lightbox.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
