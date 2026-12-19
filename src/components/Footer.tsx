"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ShieldCheck,
  Award,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-white">
              {t.brandName}
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-gold-400">
              {SITE_CONFIG.cityState}, {SITE_CONFIG.country}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.heroSubtext}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_CONFIG.social.facebook}
                aria-label="Facebook"
                className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs hover:border-gold-400 hover:text-gold-400"
              >
                FB
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                aria-label="Instagram"
                className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs hover:border-gold-400 hover:text-gold-400"
              >
                IG
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                aria-label="LinkedIn"
                className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs hover:border-gold-400 hover:text-gold-400"
              >
                IN
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                aria-label="YouTube"
                className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs hover:border-gold-400 hover:text-gold-400"
              >
                YT
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-gold-400">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-gold-400">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link href="/amenities" className="hover:text-gold-400">
                  {t.nav.amenities}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold-400">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="/investment" className="hover:text-gold-400">
                  {t.nav.investment}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-gold-400">
                  {t.nav.blog}
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-gold-400">
                  {t.nav.careers}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-gold-400">
                  {t.footer.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-gold-400 hover:underline">
                  {t.footer.adminPanel}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white">
              {t.footer.contactUs}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_CONFIG.siteOfficeAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-white">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_CONFIG.email}</span>
              </li>
              <li className="text-xs text-slate-400">
                {SITE_CONFIG.workingHours}
              </li>
            </ul>
          </div>

          {/* RERA & Certificates */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white">
              {t.footer.compliance}
            </h4>
            <div className="mt-4 space-y-3 rounded-xl border border-slate-800 bg-navy-900/60 p-4 text-xs">
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <div>
                  <span className="block font-semibold text-white">
                    RERA Registration
                  </span>
                  <span className="text-slate-300">{SITE_CONFIG.reraNumber}</span>
                </div>
              </div>
              <a
                href={SITE_CONFIG.reraWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-gold-400 hover:underline"
              >
                <span>{SITE_CONFIG.reraWebsiteLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <div className="flex items-center gap-2 border-t border-slate-800 pt-3 text-slate-400">
                <Award className="h-4 w-4 shrink-0 text-gold-400" />
                <span>[CREDAI / ISO / RERA Certificate Placeholders]</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 border-t border-slate-800 pt-6 text-xs text-slate-400">
          <p className="mb-2 text-slate-300">
            <strong>Disclaimer:</strong> {t.footer.disclaimer}
          </p>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.companyName}.{" "}
              {t.footer.rights}
            </p>
            <p>
              <Link href="/privacy-policy" className="hover:text-gold-400">
                {t.footer.privacyPolicy}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
