import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy and data protection practices for ${SITE_CONFIG.companyName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-bold text-navy-900">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Last updated: [DATE PLACEHOLDER] • {SITE_CONFIG.companyName}
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="font-serif text-xl font-bold text-navy-900">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit an enquiry, book a site visit, or download a project
            brochure on this website, we collect your name, phone number, email
            address, and project preferences solely to respond to your request.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-navy-900">
            2. Cookies & Analytics
          </h2>
          <p className="mt-2">
            We use essential cookies to remember your language preference and
            optional analytics tools (Google Analytics / Meta Pixel placeholders)
            to improve website performance.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-navy-900">
            3. RERA & Disclaimer
          </h2>
          <p className="mt-2">
            {SITE_CONFIG.disclaimer} All project details are subject to
            applicable state RERA regulations ({SITE_CONFIG.reraNumber}).
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-navy-900">
            4. Contact for Privacy Requests
          </h2>
          <p className="mt-2">
            To update or delete your submitted contact information, please email
            us at <strong>{SITE_CONFIG.email}</strong> or call{" "}
            <strong>{SITE_CONFIG.phone}</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
