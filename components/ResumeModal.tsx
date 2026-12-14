"use client";

import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioContent } from "@/data/portfolio-data";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { language } = useLanguage();
  const content = portfolioContent[language];
  const { modal, identity } = content;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 font-mono"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={modal.title}
    >
      <div
        className="relative w-full max-w-4xl h-[85dvh] bg-[#0c0c0c] border border-[#525252] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#262626] text-xs">
          <div className="truncate text-[#e5e5e5]">
            <span className="text-[#4ade80]">$ open </span>
            <span>CV_AxelOrd.pdf</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={identity.resumeUrl}
              download="CV_AxelOrd.pdf"
              className="text-[#4ade80] hover:underline whitespace-nowrap"
            >
              [{modal.downloadBtn}]
            </a>
            <a
              href={identity.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a3a3a3] hover:text-white hover:underline hidden sm:inline whitespace-nowrap"
            >
              [{modal.openTabBtn}]
            </a>
            <button
              type="button"
              onClick={onClose}
              className="text-[#e5e5e5] hover:text-[#4ade80] cursor-pointer"
              aria-label={modal.closeLabel}
            >
              [ESC / X]
            </button>
          </div>
        </div>

        <div className="flex-1 w-full bg-[#0c0c0c]">
          <iframe
            src={`${identity.resumeUrl}#toolbar=0`}
            title="CV Axel Randall Ordoñez Ricaldi"
            className="w-full h-full border-none"
          />
        </div>
      </div>
    </div>
  );
}
