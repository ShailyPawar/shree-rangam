import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE_CONFIG.companyName} in ${SITE_CONFIG.cityState}. Visit our site office, call us, chat on WhatsApp, or submit an enquiry online.`,
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Get in Touch
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Contact {SITE_CONFIG.companyName}
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Speak with our property advisors, schedule a site visit, or visit
            our site office in {SITE_CONFIG.cityState}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-ivory p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-navy-900">
                Site Office & Direct Channels
              </h2>
              <ul className="mt-6 space-y-5 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <strong className="block text-navy-900">Site Office</strong>
                    <span>{SITE_CONFIG.siteOfficeAddress}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <strong className="block text-navy-900">Phone</strong>
                    <a href={SITE_CONFIG.phoneHref} className="hover:underline">
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <strong className="block text-navy-900">Email</strong>
                    <span>{SITE_CONFIG.email}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <strong className="block text-navy-900">
                      Working Hours
                    </strong>
                    <span>{SITE_CONFIG.workingHours}</span>
                  </div>
                </li>
              </ul>

              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat on WhatsApp ({SITE_CONFIG.whatsapp})</span>
              </a>
            </div>

            {/* Google Map Placeholder */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-serif text-lg font-bold text-navy-900">
                Google Map Location
              </h3>
              <div className="mt-3 flex h-56 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-500">
                [GOOGLE MAP IFRAME EMBED PLACEHOLDER — Replace with your Google
                Maps embed URL]
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-navy-900">
                Send Us an Enquiry
              </h2>
              <p className="mb-6 mt-1 text-sm text-slate-600">
                Fill in your details and our team will respond promptly.
              </p>
              <EnquiryForm enquiryType="General" showVisitFields />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
