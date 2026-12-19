"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, RotateCcw } from "lucide-react";
import { Project, ProjectStatus } from "@/lib/types";
import { useLanguage } from "./LanguageContext";
import { ProjectCard } from "./ProjectCard";

export function ProjectsClient({ projects }: { projects: Project[] }) {
  const { t } = useLanguage();
  const searchParams = useSearchParams();

  const [statusTab, setStatusTab] = useState<"All" | ProjectStatus>("All");
  const [typeFilter, setTypeFilter] = useState<string>(
    searchParams.get("type") || ""
  );
  const [locationFilter, setLocationFilter] = useState<string>(
    searchParams.get("location") || ""
  );
  const [budgetFilter, setBudgetFilter] = useState<string>(
    searchParams.get("budget") || ""
  );

  const locations = useMemo(
    () => Array.from(new Set(projects.map((p) => p.location))),
    [projects]
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (statusTab !== "All" && p.status !== statusTab) return false;
      if (typeFilter && p.type !== typeFilter) return false;
      if (locationFilter && p.location !== locationFilter) return false;
      if (budgetFilter === "under-75" && p.budgetMinLakhs >= 75) return false;
      if (
        budgetFilter === "75-150" &&
        (p.budgetMaxLakhs < 75 || p.budgetMinLakhs > 150)
      )
        return false;
      if (budgetFilter === "above-150" && p.budgetMaxLakhs <= 150) return false;
      return true;
    });
  }, [projects, statusTab, typeFilter, locationFilter, budgetFilter]);

  const resetFilters = () => {
    setStatusTab("All");
    setTypeFilter("");
    setLocationFilter("");
    setBudgetFilter("");
  };

  const tabs: { key: "All" | ProjectStatus; label: string }[] = [
    { key: "All", label: t.projects.all },
    { key: "Ongoing", label: t.projects.ongoing },
    { key: "Completed", label: t.projects.completed },
    { key: "Upcoming", label: t.projects.upcoming },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Status Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap gap-2" role="tablist">
          {tabs.map((tab) => {
            const active = statusTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusTab(tab.key)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-navy-900 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="text-sm text-slate-500">
          Showing <strong className="text-navy-900">{filtered.length}</strong>{" "}
          projects
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-ivory p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-600">
          <SlidersHorizontal className="h-4 w-4" />
          <span>Filter Properties</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            aria-label="Filter by location"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-gold-500"
          >
            <option value="">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by property type"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-gold-500"
          >
            <option value="">All Property Types</option>
            <option value="Apartments">Apartments</option>
            <option value="Villas">Villas</option>
            <option value="Plots">Plots</option>
            <option value="Commercial">Commercial</option>
          </select>

          <select
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value)}
            aria-label="Filter by budget"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-gold-500"
          >
            <option value="">Any Budget</option>
            <option value="under-75">Under ₹75 Lakhs (Placeholder)</option>
            <option value="75-150">₹75L – ₹1.5 Cr (Placeholder)</option>
            <option value="above-150">Above ₹1.5 Cr (Placeholder)</option>
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{t.projects.resetFilters}</span>
          </button>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-slate-600">{t.projects.noResults}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white"
          >
            {t.projects.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
