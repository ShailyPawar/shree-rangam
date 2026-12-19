"use client";

import React, { createContext, useContext, useState } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";

type ModalMode = "enquiry" | "siteVisit" | "brochure";

interface ModalOptions {
  mode?: ModalMode;
  project?: string;
  reraNumber?: string;
}

interface EnquiryModalContextValue {
  openModal: (opts?: ModalOptions) => void;
  closeModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue>({
  openModal: () => {},
  closeModal: () => {},
});

export function EnquiryModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ModalMode>("enquiry");
  const [project, setProject] = useState("");
  const [reraNumber, setReraNumber] = useState("[RERA NUMBER]");

  const openModal = (opts?: ModalOptions) => {
    setMode(opts?.mode || "enquiry");
    setProject(opts?.project || "");
    setReraNumber(opts?.reraNumber || "[RERA NUMBER]");
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const title =
    mode === "brochure"
      ? "Download Project Brochure (PDF)"
      : mode === "siteVisit"
      ? "Schedule a Guided Site Visit"
      : "Enquire with Shree Rangam Group";

  const subtitle =
    mode === "brochure"
      ? "Enter your details below to unlock the instant PDF brochure download."
      : mode === "siteVisit"
      ? "Choose your preferred date and time slot for a personalised tour."
      : "Share your requirements and our property advisor will connect with you.";

  return (
    <EnquiryModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5 border-b border-slate-100 pb-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-600">
                Shree Rangam Group
              </span>
              <h3
                id="enquiry-modal-title"
                className="mt-1 font-serif text-2xl font-bold text-navy-900"
              >
                {title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
            </div>

            <EnquiryForm
              defaultProject={project}
              showVisitFields={mode === "siteVisit"}
              isBrochureDownload={mode === "brochure"}
              reraNumber={reraNumber}
              onSuccess={closeModal}
              compact
            />
          </div>
        </div>
      )}
    </EnquiryModalContext.Provider>
  );
}

export function useEnquiryModal() {
  return useContext(EnquiryModalContext);
}
