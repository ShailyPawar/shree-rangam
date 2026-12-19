import type { Metadata } from "next";
import {
  Trees,
  Waves,
  Dumbbell,
  Shield,
  Zap,
  Car,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Amenities & Specifications",
  description: `Explore lifestyle amenities and construction specifications across ${SITE_CONFIG.companyName} projects.`,
};

export default function AmenitiesPage() {
  const amenities = [
    {
      icon: Waves,
      title: "Clubhouse & Swimming Pool",
      desc: "Resort-style leisure deck, indoor games, and multipurpose community hall.",
    },
    {
      icon: Trees,
      title: "Landscaped Central Greens",
      desc: "Native tree avenues, reflexology paths, and senior citizen seating zones.",
    },
    {
      icon: Dumbbell,
      title: "Fitness & Wellness Zone",
      desc: "Equipped gymnasium, yoga pavilion, and dedicated jogging track.",
    },
    {
      icon: Shield,
      title: "3-Tier 24x7 Security",
      desc: "Gated entry, CCTV surveillance at key points, and intercom connectivity.",
    },
    {
      icon: Zap,
      title: "Power Backup & Solar",
      desc: "Backup for lifts & common areas, plus solar-lit avenues and rainwater harvesting.",
    },
    {
      icon: Car,
      title: "Covered & Visitor Parking",
      desc: "Wide driveways, EV-charging provision placeholders, and dedicated visitor bays.",
    },
  ];

  const specs = [
    {
      category: "Structure",
      detail: "[Earthquake-resistant RCC framed structure as per IS codes — Placeholder]",
    },
    {
      category: "Flooring",
      detail: "[Vitrified tiles in living/dining & bedrooms; anti-skid tiles in balconies — Placeholder]",
    },
    {
      category: "Kitchen",
      detail: "[Granite platform with stainless steel sink and dado tiles — Placeholder]",
    },
    {
      category: "Doors & Windows",
      detail: "[Laminated flush doors & UPVC / powder-coated aluminium sliding windows — Placeholder]",
    },
    {
      category: "Electrical",
      detail: "[Concealed copper wiring with modular switches and MCB distribution — Placeholder]",
    },
    {
      category: "Plumbing & Sanitary",
      detail: "[Branded CP fittings and sanitaryware with concealed CPVC piping — Placeholder]",
    },
  ];

  return (
    <div>
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Crafted for Comfort
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Amenities & Specifications
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Every development by {SITE_CONFIG.companyName} blends thoughtful
            lifestyle amenities with durable architectural specifications.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="/images/clubhouse-amenities.jpg"
              alt="Shree Rangam Group clubhouse and pool amenities"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-600">
              <Sparkles className="h-4 w-4" />
              Community Lifestyle
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900">
              Spaces Designed for Every Generation
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              From children’s play parks and senior citizen sit-outs to modern
              clubhouse lounges, our amenities encourage healthy, connected
              neighbourhood living.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((a) => (
            <div
              key={a.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                <a.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-bold text-navy-900">
                {a.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-bold text-navy-900">
            Standard Construction Specifications
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">
            {SITE_CONFIG.disclaimer}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {specs.map((s) => (
              <div
                key={s.category}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-navy-900">
                    {s.category}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
