import type { Metadata } from "next";
import { Landmark, CheckCircle2 } from "lucide-react";
import { EmiCalculator } from "@/components/EmiCalculator";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Home Loan & EMI Calculator",
  description: `Calculate your monthly home loan EMI, view approved bank partners, and understand the step-by-step homebuying process with ${SITE_CONFIG.companyName}.`,
};

export default function HomeLoanPage() {
  const bankPartners = [
    "[Bank Partner 1 — e.g. SBI Placeholder]",
    "[Bank Partner 2 — e.g. HDFC Bank Placeholder]",
    "[Bank Partner 3 — e.g. ICICI Bank Placeholder]",
    "[Bank Partner 4 — e.g. Axis Bank Placeholder]",
    "[Bank Partner 5 — e.g. Bank of Baroda Placeholder]",
    "[Bank Partner 6 — e.g. LIC Housing Placeholder]",
  ];

  const steps = [
    {
      step: "01",
      title: "Select Your Home & Site Visit",
      desc: "Explore RERA-registered projects, visit the site with our advisor, and shortlist your preferred unit.",
    },
    {
      step: "02",
      title: "Booking & Allotment",
      desc: "Complete the booking form with KYC documents and receive your formal allotment letter.",
    },
    {
      step: "03",
      title: "Home Loan Sanction",
      desc: "Our dedicated loan desk helps you submit income & property documents to our partner banks.",
    },
    {
      step: "04",
      title: "Agreement & Registration",
      desc: "Execute the registered Agreement for Sale and track construction-linked disbursements.",
    },
    {
      step: "05",
      title: "Possession & Handover",
      desc: "Complete final inspection, receive your keys, and welcome your family home.",
    },
  ];

  return (
    <div>
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Financial Planning
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Home Loan & EMI Calculator
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Plan your home purchase with confidence using our interactive EMI
            calculator and dedicated bank loan assistance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <EmiCalculator />
      </section>

      {/* Bank Partners */}
      <section className="bg-ivory py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-navy-900">
              Approved Banking Partners [Placeholders]
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Replace with official logos of banks that have approved your
              projects.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bankPartners.map((bank) => (
              <div
                key={bank}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <Landmark className="h-6 w-6 shrink-0 text-gold-600" />
                <span className="text-sm font-semibold text-navy-900">
                  {bank}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Buying Process */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-navy-900">
          Step-by-Step Homebuying Process
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-5">
          {steps.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span className="font-serif text-3xl font-bold text-gold-500">
                {s.step}
              </span>
              <h3 className="mt-2 font-serif text-lg font-bold text-navy-900">
                {s.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {s.desc}
              </p>
              <CheckCircle2 className="mt-4 h-4 w-4 text-emerald-600" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
