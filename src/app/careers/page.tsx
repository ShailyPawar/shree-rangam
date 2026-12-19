import type { Metadata } from "next";
import { Briefcase, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Careers",
  description: `Join ${SITE_CONFIG.companyName} in ${SITE_CONFIG.cityState}. Explore open roles in civil engineering, sales, architecture, and customer relations.`,
};

export default function CareersPage() {
  const openings = [
    {
      title: "[Role Placeholder 1 — e.g. Site Civil Engineer]",
      dept: "Engineering & Execution",
      location: SITE_CONFIG.cityState,
      type: "Full-Time",
    },
    {
      title: "[Role Placeholder 2 — e.g. Real Estate Sales Advisor]",
      dept: "Sales & CRM",
      location: SITE_CONFIG.cityState,
      type: "Full-Time",
    },
    {
      title: "[Role Placeholder 3 — e.g. Project Architect]",
      dept: "Design & Planning",
      location: SITE_CONFIG.cityState,
      type: "Full-Time",
    },
  ];

  return (
    <div>
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Build With Us
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Careers at {SITE_CONFIG.companyName}
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Join a values-driven team shaping landmark homes and communities in{" "}
            {SITE_CONFIG.cityState}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-serif text-3xl font-bold text-navy-900">
              Current Openings [Placeholders]
            </h2>
            {openings.map((job) => (
              <div
                key={job.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                      {job.dept}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-bold text-navy-900">
                      {job.title}
                    </h3>
                  </div>
                  <Briefcase className="h-6 w-6 shrink-0 text-navy-900" />
                </div>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-gold-600" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-gold-600" />
                    {job.type}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-ivory p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-navy-900">
                Apply / Submit Your Profile
              </h2>
              <p className="mb-5 mt-1 text-sm text-slate-600">
                Mention the role you are applying for in the message field.
              </p>
              <EnquiryForm
                enquiryType="Career"
                defaultProject="Career Application"
                compact
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
