"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export interface EmailDownloadModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadStart?: () => void;
  downloadUrl: string;
  fileName: string;
  labels: {
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    submitting: string;
    cancel: string;
    privacyNote: string;
    successTitle: string;
    successMessage: string;
    errorMessage: string;
    invalidEmail: string;
    close: string;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success" | "error";

export const EmailDownloadModal: React.FC<EmailDownloadModalProps> = ({
  open,
  onClose,
  onDownloadStart,
  downloadUrl,
  fileName,
  labels,
}) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setStatus("idle");
    setErrorMsg(null);
    setEmail("");

    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollBarWidth}px`;

    const t = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      window.clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const triggerDownload = useCallback(() => {
    const anchor = document.createElement("a");
    anchor.href = downloadUrl;
    anchor.download = fileName;
    anchor.rel = "noopener";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }, [downloadUrl, fileName]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = email.trim();
      if (!EMAIL_REGEX.test(trimmed)) {
        setStatus("error");
        setErrorMsg(labels.invalidEmail);
        return;
      }

      setStatus("submitting");
      setErrorMsg(null);

      try {
        const res = await fetch("/api/requirements-sheet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: trimmed,
            country: Intl.DateTimeFormat().resolvedOptions().timeZone ?? "",
          }),
        });

        if (!res.ok) {
          let message = labels.errorMessage;
          try {
            const data = (await res.json()) as { message?: string };
            if (data?.message) message = data.message;
          } catch {
            // ignore parsing error; keep default
          }
          throw new Error(message);
        }

        setStatus("success");
        onDownloadStart?.();
        triggerDownload();
      } catch (err) {
        setStatus("error");
        setErrorMsg(
          err instanceof Error ? err.message : labels.errorMessage,
        );
      }
    },
    [email, labels.errorMessage, labels.invalidEmail, onDownloadStart, triggerDownload],
  );

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-ink/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="requirements-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-md border-2 border-ink bg-paper text-ink shadow-[6px_6px_0_#121212]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={labels.close}
          className="absolute end-2 top-2 z-10 flex h-11 w-11 items-center justify-center text-ink transition-colors hover:bg-nano"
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
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="h-2 w-full border-b-2 border-ink bg-nano" />

        <div className="p-6 md:p-8">
          {status === "success" ? (
            <div className="py-4 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center border-2 border-ink bg-nano text-ink">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h3
                id="requirements-modal-title"
                className="mb-2 font-zen text-xl font-black"
              >
                {labels.successTitle}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-mute">
                {labels.successMessage}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-12 items-center justify-center bg-ink px-6 font-bold text-paper transition-transform hover:-translate-y-0.5"
              >
                {labels.close}
              </button>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} noValidate>
                <label
                  htmlFor="requirements-email"
                  className="mb-2 block text-[15px] font-bold"
                >
                  {labels.emailLabel}
                </label>
                <input
                  ref={inputRef}
                  id="requirements-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") {
                      setStatus("idle");
                      setErrorMsg(null);
                    }
                  }}
                  placeholder={labels.emailPlaceholder}
                  disabled={status === "submitting"}
                  autoComplete="email"
                  className="w-full border-2 border-ink bg-paper px-4 py-3 text-[16px] text-ink outline-none transition-shadow placeholder:text-mute/70 focus:shadow-[6px_6px_0_#FFD21F] disabled:opacity-50"
                  aria-invalid={status === "error"}
                  aria-describedby={
                    errorMsg ? "requirements-email-error" : undefined
                  }
                />
                {errorMsg && (
                  <p
                    id="requirements-email-error"
                    className="mt-2 text-sm font-bold text-[#B42318]"
                    role="alert"
                  >
                    {errorMsg}
                  </p>
                )}

                <p className="mt-3 text-xs leading-relaxed text-mute">
                  {labels.privacyNote}
                </p>

                <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={status === "submitting"}
                    className="inline-flex h-12 items-center justify-center border-2 border-ink bg-paper px-5 font-bold text-ink transition-colors hover:bg-paper-2 disabled:opacity-50"
                  >
                    {labels.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex h-12 items-center justify-center gap-2 border-2 border-ink bg-nano px-6 font-bold text-ink transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <svg
                          className="animate-spin [html[data-motion=calm]_&]:animate-none"
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                        </svg>
                        {labels.submitting}
                      </>
                    ) : (
                      <>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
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
                        {labels.submit}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default EmailDownloadModal;
