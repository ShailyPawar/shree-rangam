"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone, MessageSquareText, Cookie, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { useEnquiryModal } from "./EnquiryModalContext";
import { useLanguage } from "./LanguageContext";

export function FloatingWidgets() {
  const { openModal } = useEnquiryModal();
  const { t } = useLanguage();
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem("srg_cookie_consent");
      if (!consent) {
        setShowCookieBanner(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const acceptCookies = () => {
    try {
      localStorage.setItem("srg_cookie_consent", "accepted");
    } catch {
      // ignore
    }
    setShowCookieBanner(false);
  };

  return (
    <>
      {/* Sticky Right Side "Enquire Now" Button (Desktop/Tablet) */}
      <button
        type="button"
        onClick={() => openModal({ mode: "enquiry" })}
        className="fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 rounded-l-xl bg-gold-500 px-3 py-4 text-xs font-bold uppercase tracking-widest text-navy-950 shadow-lg transition hover:bg-gold-400 md:flex md:items-center md:gap-2"
        style={{ writingMode: "vertical-rl" }}
        aria-label="Enquire Now"
      >
        <MessageSquareText className="h-4 w-4 rotate-90" />
        <span>{t.nav.enquireNow}</span>
      </button>

      {/* Bottom Right Floating WhatsApp + Mobile Click-to-Call */}
      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3">
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label="Call Shree Rangam Group"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-gold-400 shadow-lg ring-2 ring-white transition hover:scale-105 md:hidden"
        >
          <Phone className="h-5 w-5" />
        </a>

        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp (${SITE_CONFIG.whatsapp})`}
          title={`WhatsApp: ${SITE_CONFIG.whatsapp}`}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-white transition hover:scale-105 hover:bg-emerald-700"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>

      {/* Slim, non-overlapping Cookie Consent Pill (bottom-left) */}
      {showCookieBanner && (
        <div className="fixed bottom-5 left-5 z-40 max-w-xs rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-xl backdrop-blur-md">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <p className="text-[11px] leading-relaxed text-slate-600">
                We use cookies to improve your experience.{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-navy-900 underline"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>
            <button
              type="button"
              onClick={acceptCookies}
              aria-label="Dismiss cookie notice"
              className="text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={acceptCookies}
            className="mt-2.5 w-full rounded-lg bg-navy-900 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
          >
            Accept Cookies
          </button>
        </div>
      )}
    </>
  );
}
