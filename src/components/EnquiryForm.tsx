"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Send, Download } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { Enquiry } from "@/lib/types";

interface EnquiryFormProps {
  defaultProject?: string;
  enquiryType?: Enquiry["type"];
  showVisitFields?: boolean;
  isBrochureDownload?: boolean;
  reraNumber?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

export function EnquiryForm({
  defaultProject = "",
  enquiryType = "General",
  showVisitFields = false,
  isBrochureDownload = false,
  reraNumber = "[RERA NUMBER]",
  onSuccess,
  compact = false,
}: EnquiryFormProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [projectInterest, setProjectInterest] = useState(defaultProject || "General Enquiry");
  const [message, setMessage] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("10:30 AM – 12:00 PM");
  const [honeypot, setHoneypot] = useState("");
  const [mountTs, setMountTs] = useState<number>(0);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMountTs(Date.now());
  }, []);

  useEffect(() => {
    if (defaultProject) {
      setProjectInterest(defaultProject);
    }
  }, [defaultProject]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: isBrochureDownload
            ? "Brochure"
            : showVisitFields
            ? "SiteVisit"
            : enquiryType,
          name,
          phone,
          email,
          projectInterest,
          message:
            message ||
            (isBrochureDownload
              ? `Brochure download request for ${projectInterest}`
              : showVisitFields
              ? `Site visit request for ${projectInterest}`
              : ""),
          visitDate: showVisitFields ? visitDate : undefined,
          visitTime: showVisitFields ? visitTime : undefined,
          _hp: honeypot,
          _ts: mountTs,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry. Please check your details.");
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
      setSubmitting(false);

      if (isBrochureDownload) {
        const url = `/api/brochure?project=${encodeURIComponent(
          projectInterest
        )}&rera=${encodeURIComponent(reraNumber)}`;
        const link = document.createElement("a");
        link.href = url;
        link.download = "Shree-Rangam-Brochure.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }

      if (onSuccess) {
        setTimeout(onSuccess, 1800);
      }
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-600" />
        <p className="font-medium text-emerald-900">{t.forms.success}</p>
        {isBrochureDownload && (
          <a
            href={`/api/brochure?project=${encodeURIComponent(
              projectInterest
            )}&rera=${encodeURIComponent(reraNumber)}`}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
          >
            <Download className="h-4 w-4" />
            {t.forms.downloadBrochure}
          </a>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-3" : "space-y-4"}>
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url_hp">Leave this empty</label>
        <input
          id="website_url_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className={compact ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
            {t.forms.name} *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rajesh Sharma"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
            {t.forms.phone} *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
      </div>

      <div className={compact ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
            {t.forms.email} *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
            {t.forms.projectInterest}
          </label>
          <input
            type="text"
            value={projectInterest}
            onChange={(e) => setProjectInterest(e.target.value)}
            placeholder="Project Name"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
      </div>

      {showVisitFields && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              {t.forms.visitDate} *
            </label>
            <input
              type="date"
              required
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              {t.forms.visitTime}
            </label>
            <select
              value={visitTime}
              onChange={(e) => setVisitTime(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
            >
              <option>10:30 AM – 12:00 PM</option>
              <option>12:00 PM – 02:00 PM</option>
              <option>02:00 PM – 04:00 PM</option>
              <option>04:00 PM – 06:30 PM</option>
            </select>
          </div>
        </div>
      )}

      {!isBrochureDownload && (
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600">
            {t.forms.message}
          </label>
          <textarea
            rows={compact ? 2 : 3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share preferred BHK / plot size or any questions..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 disabled:opacity-60"
      >
        {isBrochureDownload ? (
          <Download className="h-4 w-4 text-gold-400" />
        ) : (
          <Send className="h-4 w-4 text-gold-400" />
        )}
        {submitting
          ? t.forms.submitting
          : isBrochureDownload
          ? t.forms.downloadBrochure
          : t.forms.submit}
      </button>
    </form>
  );
}
