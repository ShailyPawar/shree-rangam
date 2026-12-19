"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  ExternalLink,
  Download,
  Calendar,
  CheckCircle2,
  Building2,
  PlayCircle,
  Hammer,
  ArrowLeft,
  Compass,
} from "lucide-react";
import { Project } from "@/lib/types";
import { SITE_CONFIG } from "@/lib/config";
import { useEnquiryModal } from "./EnquiryModalContext";
import { EnquiryForm } from "./EnquiryForm";

export function ProjectDetailClient({ project }: { project: Project }) {
  const { openModal } = useEnquiryModal();
  const [activeImage, setActiveImage] = useState(
    project.galleryImages[0] || "/images/hero-residence.jpg"
  );
  const [formTab, setFormTab] = useState<"enquiry" | "visit">("enquiry");

  return (
    <div className="bg-white">
      {/* Top Breadcrumb & Title Banner */}
      <section className="bg-navy-900 py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-400 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Projects</span>
          </Link>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-navy-950">
                  {project.status}
                </span>
                <span className="rounded-full border border-slate-600 px-3 py-1 text-xs font-medium text-slate-200">
                  {project.type}
                </span>
              </div>
              <h1 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
                {project.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-gold-400" />
                  {project.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-gold-400" />
                  RERA: {project.reraNumber}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  openModal({
                    mode: "brochure",
                    project: project.name,
                    reraNumber: project.reraNumber,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 shadow transition hover:bg-gold-400"
              >
                <Download className="h-4 w-4" />
                <span>Download Brochure (PDF)</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  openModal({ mode: "siteVisit", project: project.name })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Calendar className="h-4 w-4 text-gold-400" />
                <span>Book Site Visit</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 8 Columns */}
          <div className="space-y-12 lg:col-span-8">
            {/* Image Gallery */}
            <div>
              <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm">
                <img
                  src={activeImage}
                  alt={`${project.name} view`}
                  className="h-full w-full object-cover"
                />
              </div>
              {project.galleryImages.length > 1 && (
                <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {project.galleryImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImage(img)}
                      className={`aspect-[16/10] overflow-hidden rounded-xl border-2 transition ${
                        activeImage === img
                          ? "border-gold-500"
                          : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${project.name} thumbnail ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
              <p className="mt-2 text-xs text-slate-500">
                {SITE_CONFIG.disclaimer}
              </p>
            </div>

            {/* Quick Key Facts */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-ivory p-6 sm:grid-cols-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Price Range
                </span>
                <p className="mt-1 font-serif text-xl font-bold text-navy-900">
                  {project.priceLabel}
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Configuration
                </span>
                <p className="mt-1 font-serif text-xl font-bold text-navy-900">
                  {project.bhkOrPlotConfig}
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Area / Sizes
                </span>
                <p className="mt-1 font-serif text-xl font-bold text-navy-900">
                  {project.sizesLabel}
                </p>
              </div>
            </div>

            {/* Overview & Highlights */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                Project Overview
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">
                {project.overview}
              </p>

              <h3 className="mt-6 font-serif text-xl font-bold text-navy-900">
                Key Highlights
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                Amenities
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {project.amenities.map((am, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-medium text-navy-900 shadow-xs"
                  >
                    <Building2 className="h-4 w-4 shrink-0 text-gold-600" />
                    <span>{am}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floor Plans */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                Floor Plans & Layouts
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {project.floorPlans.map((fp, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="aspect-[16/10] bg-slate-100">
                      <img
                        src={fp.image}
                        alt={fp.label}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-serif text-lg font-bold text-navy-900">
                        {fp.label}
                      </h4>
                      <div className="mt-1 flex items-center justify-between text-xs text-slate-600">
                        <span>Area: {fp.size}</span>
                        <span className="inline-flex items-center gap-1">
                          <Compass className="h-3.5 w-3.5 text-gold-600" />
                          {fp.facing}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Virtual / Video Tour */}
            <div className="rounded-2xl border border-slate-200 bg-navy-950 p-6 text-white sm:p-8">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                    Walkthrough
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-bold">
                    Virtual & Video Tour
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">
                    {project.videoTourUrl
                      ? "Watch the architectural walkthrough for this project."
                      : "[VIDEO / 360° VIRTUAL TOUR EMBED PLACEHOLDER — Add your YouTube or Matterport URL in the Admin Panel.]"}
                  </p>
                </div>
                <PlayCircle className="h-12 w-12 shrink-0 text-gold-400" />
              </div>
              {project.videoTourUrl && (
                <div className="mt-5 aspect-video overflow-hidden rounded-xl">
                  <iframe
                    src={project.videoTourUrl}
                    title={`${project.name} Video Tour`}
                    className="h-full w-full"
                    allowFullScreen
                  />
                </div>
              )}
            </div>

            {/* Construction Progress Updates */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                Construction Progress Updates
              </h2>
              <div className="mt-4 space-y-3">
                {project.constructionUpdates.map((upd, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-ivory p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <Hammer className="h-5 w-5 text-gold-600" />
                      <div>
                        <p className="font-semibold text-navy-900">
                          {upd.milestone}
                        </p>
                        <p className="text-xs text-slate-500">{upd.date}</p>
                      </div>
                    </div>
                    <span className="inline-block w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-900 ring-1 ring-slate-200">
                      {upd.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location Map & RERA Compliance Box */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-serif text-xl font-bold text-navy-900">
                  Location Map
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {project.location} — [GOOGLE MAP EMBED PLACEHOLDER]
                </p>
                <div className="mt-4 flex h-44 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white text-xs text-slate-500">
                  [Interactive Google Map Placeholder for {project.location}]
                </div>
              </div>

              <div className="rounded-2xl border border-gold-400/50 bg-gold-100/40 p-6">
                <div className="flex items-center gap-2 text-navy-900">
                  <ShieldCheck className="h-6 w-6 text-gold-600" />
                  <h3 className="font-serif text-xl font-bold">
                    RERA Compliance
                  </h3>
                </div>
                <p className="mt-3 text-sm text-slate-700">
                  <strong>RERA Registration Number:</strong>{" "}
                  {project.reraNumber}
                </p>
                <a
                  href={SITE_CONFIG.reraWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline hover:text-gold-600"
                >
                  <span>{SITE_CONFIG.reraWebsiteLabel}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <p className="mt-4 text-xs text-slate-600">
                  {SITE_CONFIG.disclaimer}
                </p>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Sticky Enquiry & Site Visit Box */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
              <div className="mb-4 flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setFormTab("enquiry")}
                  className={`flex-1 rounded-lg py-2 text-xs font-bold transition ${
                    formTab === "enquiry"
                      ? "bg-navy-900 text-white shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  Enquire Now
                </button>
                <button
                  type="button"
                  onClick={() => setFormTab("visit")}
                  className={`flex-1 rounded-lg py-2 text-xs font-bold transition ${
                    formTab === "visit"
                      ? "bg-navy-900 text-white shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  Book Site Visit
                </button>
              </div>

              <h3 className="font-serif text-xl font-bold text-navy-900">
                {formTab === "visit"
                  ? "Schedule a Site Visit"
                  : `Interested in ${project.name}?`}
              </h3>
              <p className="mb-4 mt-1 text-xs text-slate-500">
                Get floor plans, price sheet, and availability details directly.
              </p>

              <EnquiryForm
                defaultProject={project.name}
                enquiryType={formTab === "visit" ? "SiteVisit" : "Project"}
                showVisitFields={formTab === "visit"}
                compact
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
