import type { Metadata } from "next";
import Link from "next/link";
import { TrendingUp, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Investment & Why Us",
  description: `Discover why investing with ${SITE_CONFIG.companyName} in ${SITE_CONFIG.cityState} offers strong appreciation, location advantages, and RERA-backed trust.`,
};

export default function InvestmentPage() {
  return (
    <div>
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Smart Real Estate Decisions
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Investment & Why Shree Rangam Group
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Strategic locations in {SITE_CONFIG.cityState}, clear legal titles,
            and a delivery record built for long-term family wealth.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <MapPin className="h-9 w-9 text-gold-600" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-navy-900">
              Location Advantages
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              [LOCATION ADVANTAGE PLACEHOLDER: Highlight proximity to highways,
              upcoming metro/rail corridors, schools, hospitals, and IT/business
              hubs in {SITE_CONFIG.cityState}.]
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <TrendingUp className="h-9 w-9 text-gold-600" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-navy-900">
              Appreciation Potential
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              [APPRECIATION PLACEHOLDER: Explain infrastructure growth drivers,
              rental yield demand, and steady capital appreciation in emerging
              micro-markets.]
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <ShieldCheck className="h-9 w-9 text-gold-600" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-navy-900">
              Trust & Delivery Record
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              [DELIVERY RECORD PLACEHOLDER: {SITE_CONFIG.keyNumbers.years} years
              of experience, {SITE_CONFIG.keyNumbers.homesDelivered} homes
              delivered, and 100% RERA-registered projects.]
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-ivory p-8 text-center">
          <h3 className="font-serif text-2xl font-bold text-navy-900">
            Explore High-Potential Projects
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            Compare apartments, villas, plots, and commercial spaces tailored to
            your investment horizon.
          </p>
          <Link
            href="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
          >
            <span>Browse Projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
