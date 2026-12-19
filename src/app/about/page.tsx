import type { Metadata } from "next";
import { Award, Compass, Eye, HeartHandshake, Users, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.companyName}, our story, vision, leadership, values, and commitment to quality real estate in ${SITE_CONFIG.cityState}.`,
};

export default function AboutPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Our Heritage & Vision
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            About {SITE_CONFIG.companyName}
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            [SHORT COMPANY INTRO PLACEHOLDER: Building trustworthy, family-oriented
            communities in {SITE_CONFIG.cityState}, India.]
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              Our Story
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900">
              [Company Story Headline Placeholder]
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              [COMPANY STORY PLACEHOLDER 1: Share how Shree Rangam Group began,
              the founding principles, and the milestone developments delivered
              for families across {SITE_CONFIG.cityState}.]
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              [COMPANY STORY PLACEHOLDER 2: Highlight our focus on legal
              clarity, RERA compliance, architectural excellence, and enduring
              relationships with homeowners.]
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
            <img
              src="/images/villa-project.jpg"
              alt="Shree Rangam Group residential architecture"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-ivory py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-bold text-navy-900">
              Our Vision
            </h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              [VISION PLACEHOLDER: To be the most trusted real estate developer
              in {SITE_CONFIG.cityState}, creating sustainable neighbourhoods
              where generations thrive.]
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-bold text-navy-900">
              Our Mission
            </h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              [MISSION PLACEHOLDER: To deliver thoughtfully designed,
              RERA-compliant homes and commercial spaces with uncompromised
              structural quality and transparent timelines.]
            </p>
          </div>
        </div>
      </section>

      {/* Founder / Director Message */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-navy-900 p-8 text-white sm:p-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Leadership Message
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold">
            From the Desk of the Founder & Managing Director
          </h2>
          <blockquote className="mt-6 border-l-4 border-gold-500 pl-5 text-lg italic leading-relaxed text-slate-200">
            “[FOUNDER / DIRECTOR MESSAGE PLACEHOLDER: A home is not merely brick
            and mortar—it is a family’s lifelong sanctuary. At Shree Rangam
            Group, every project carries our personal commitment to honesty,
            craftsmanship, and timely delivery.]”
          </blockquote>
          <div className="mt-6">
            <div className="font-serif text-xl font-bold text-gold-400">
              [FOUNDER / DIRECTOR NAME PLACEHOLDER]
            </div>
            <div className="text-sm text-slate-300">
              Founder & Managing Director, {SITE_CONFIG.companyName}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-bold text-navy-900">
            Our Core Values
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Integrity & Transparency" },
              { icon: HeartHandshake, title: "Family-Centric Planning" },
              { icon: Award, title: "Engineering Excellence" },
              { icon: Users, title: "Community Stewardship" },
            ].map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
              >
                <val.icon className="mx-auto h-8 w-8 text-gold-600" />
                <h3 className="mt-3 font-serif text-lg font-bold text-navy-900">
                  {val.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600">
                  [Value description placeholder]
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Team Placeholders */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-bold text-navy-900">
              Awards & Recognitions
            </h2>
            <div className="mt-6 space-y-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <Award className="mt-0.5 h-6 w-6 shrink-0 text-gold-600" />
                  <div>
                    <h3 className="font-semibold text-navy-900">
                      [AWARD TITLE PLACEHOLDER {n}]
                    </h3>
                    <p className="text-sm text-slate-600">
                      [Awarding Body & Year Placeholder]
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-bold text-navy-900">
              Leadership Team
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="rounded-xl border border-slate-200 bg-ivory p-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 font-serif text-lg font-bold text-gold-400">
                    {n}
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-bold text-navy-900">
                    [TEAM MEMBER {n} NAME]
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                    [DESIGNATION PLACEHOLDER]
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    [Short bio placeholder]
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
