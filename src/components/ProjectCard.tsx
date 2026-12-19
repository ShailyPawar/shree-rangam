"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ShieldCheck, ArrowRight, Maximize2 } from "lucide-react";
import { Project } from "@/lib/types";
import { useLanguage } from "./LanguageContext";
import { useEnquiryModal } from "./EnquiryModalContext";

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const { openModal } = useEnquiryModal();

  const statusColor =
    project.status === "Ongoing"
      ? "bg-amber-100 text-amber-900 border-amber-300"
      : project.status === "Completed"
      ? "bg-emerald-100 text-emerald-900 border-emerald-300"
      : "bg-sky-100 text-sky-900 border-sky-300";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={project.galleryImages[0] || "/images/hero-residence.jpg"}
          alt={`${project.name} in ${project.location}`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusColor}`}
          >
            {project.status}
          </span>
          <span className="rounded-full bg-navy-900/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {project.type}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-gold-600">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span>{project.location}</span>
        </div>

        <h3 className="mt-1.5 font-serif text-xl font-bold text-navy-900">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-gold-600"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-slate-600">
          {project.overview}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-ivory p-3 text-xs">
          <div>
            <span className="block text-slate-500">Price Range</span>
            <span className="font-semibold text-navy-900">
              {project.priceLabel}
            </span>
          </div>
          <div>
            <span className="block text-slate-500">Configuration</span>
            <span className="inline-flex items-center gap-1 font-semibold text-navy-900">
              <Maximize2 className="h-3 w-3 text-gold-600" />
              {project.bhkOrPlotConfig}
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold-600" />
          <span className="truncate">
            {t.projects.reraLabel}: {project.reraNumber}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-800"
          >
            <span>{t.projects.viewDetails}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => openModal({ mode: "enquiry", project: project.name })}
            className="rounded-lg border border-gold-500 px-3 py-2.5 text-xs font-semibold text-navy-900 transition hover:bg-gold-100"
          >
            {t.nav.enquireNow}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
