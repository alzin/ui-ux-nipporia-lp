"use client";

import { useCallback, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import DocxViewer from "./DocxViewer";
import EmailDownloadModal from "./EmailDownloadModal";

export const REQUIREMENTS_SHEET_PAGES: string[] = Array.from(
  { length: 13 },
  (_, i) =>
    `/files/requirements-preview/page-${String(i + 1).padStart(2, "0")}.jpg`,
);

export const REQUIREMENTS_SHEET_FILE = "要件整理シート.docx";
export const REQUIREMENTS_SHEET_DOWNLOAD_URL = `/api/requirements-sheet/download`;

export const RequirementsSheet: React.FC = () => {
  const { t } = useLanguage();
  const ui = t.requirementsSheet;

  const [modalOpen, setModalOpen] = useState(false);

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);
  return (
    <section
      className="mt-16 border-2 border-ink bg-paper-2 p-5 md:p-8"
      aria-labelledby="requirements-sheet-heading"
    >
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="flex-1">
          <p className="flex items-center gap-3 font-unb text-[11px] uppercase tracking-[0.24em] text-mute">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-nano ring-1 ring-ink" />
            {ui.tag}
          </p>
          <h2
            id="requirements-sheet-heading"
            className="mt-3 scroll-mt-24 font-zen text-[clamp(1.5rem,3vw,2rem)] font-black leading-snug"
          >
            {ui.title}
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.85]">
            {ui.description}
          </p>
        </div>

        <button
          type="button"
          onClick={openModal}
          className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap border-2 border-ink bg-nano px-6 font-bold text-ink transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#121212]"
          aria-haspopup="dialog"
          aria-expanded={modalOpen}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          {ui.downloadButton}
        </button>
      </div>

      <DocxViewer
        pages={REQUIREMENTS_SHEET_PAGES}
        title={ui.title}
        pageLabel={ui.pageLabel}
/>

      <EmailDownloadModal
        open={modalOpen}
        onClose={closeModal}
        downloadUrl={REQUIREMENTS_SHEET_DOWNLOAD_URL}
        fileName={REQUIREMENTS_SHEET_FILE}
        labels={{
          emailLabel: ui.modal.emailLabel,
          emailPlaceholder: ui.modal.emailPlaceholder,
          submit: ui.modal.submit,
          submitting: ui.modal.submitting,
          cancel: ui.modal.cancel,
          privacyNote: ui.modal.privacyNote,
          successTitle: ui.modal.successTitle,
          successMessage: ui.modal.successMessage,
          errorMessage: ui.modal.errorMessage,
          invalidEmail: ui.modal.invalidEmail,
          close: ui.modal.close,
        }}
      />
    </section>
  );
};

export default RequirementsSheet;
