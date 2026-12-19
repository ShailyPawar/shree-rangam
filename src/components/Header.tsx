"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { useEnquiryModal } from "./EnquiryModalContext";

export function Header() {
  const pathname = usePathname();
  const { openModal } = useEnquiryModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const primaryLinks = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/about", label: "About Us" },
    { href: "/amenities", label: "Amenities" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  const moreLinks = [
    { href: "/investment", label: "Why Choose Us" },
    { href: "/blog", label: "News & Launches" },
    { href: "/careers", label: "Careers" },
  ];

  const allLinks = [...primaryLinks, ...moreLinks];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="hidden bg-navy-950 py-1.5 text-xs text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span>
              {SITE_CONFIG.cityState}, {SITE_CONFIG.country}
            </span>
            <span className="text-gold-500">•</span>
            <span>RERA: {SITE_CONFIG.reraNumber}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-gold-400"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              <span>{SITE_CONFIG.phone}</span>
            </a>
            <span className="text-slate-700">|</span>
            <span>{SITE_CONFIG.email}</span>
          </div>
        </div>
      </div>

      {/* Main Single-Row Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400 shadow-sm ring-1 ring-gold-500/40">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="h-6 w-6"
              aria-label="Shree Rangam Group Crest"
            >
              <path
                d="M18 4L6 13v17h7.5v-8.5h9V30H30V13L18 4z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M18 4v6" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <div className="whitespace-nowrap">
            <span className="block font-serif text-xl font-bold tracking-tight text-navy-900">
              {SITE_CONFIG.companyName}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
              Builders & Developers
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Main navigation"
        >
          {primaryLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition-colors ${
                  active
                    ? "font-semibold text-gold-600"
                    : "text-slate-700 hover:text-navy-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* More Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-slate-700 transition-colors hover:text-navy-900"
            >
              <span>More</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-48 rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
                  {moreLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className="block px-4 py-2 text-sm text-slate-700 transition hover:bg-ivory hover:text-navy-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Action */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => openModal({ mode: "enquiry" })}
            className="hidden whitespace-nowrap rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 sm:inline-flex"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex rounded-lg border border-slate-200 p-2 text-navy-900 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
            {allLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-gold-100 text-navy-900"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal({ mode: "enquiry" });
            }}
            className="mt-4 w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Enquire Now
          </button>
        </div>
      )}
    </header>
  );
}
