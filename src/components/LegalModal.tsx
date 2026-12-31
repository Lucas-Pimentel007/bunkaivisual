import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCS, type LegalDocType } from '../data/content';

interface LegalModalProps {
  docType: LegalDocType | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [docType, onClose]);

  if (!docType) return null;

  const doc = LEGAL_DOCS[docType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1B1A]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#F7F2E7] text-[#1C1B1A] border border-[#14555A]/25 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#1C1B1A]/10 hover:bg-[#1C1B1A]/20 text-[#1C1B1A] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3
          id="legal-modal-title"
          className="font-display font-bold text-3xl text-[#1C1B1A] pr-10"
        >
          {doc.title}
        </h3>

        <div className="mt-4 space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#1C1B1A]/85">
          {doc.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#1C1B1A] hover:bg-[#14555A] text-[#F7F2E7] font-semibold text-sm px-5 py-2.5 transition-colors cursor-pointer"
        >
          Entendi
        </button>
      </div>
    </div>
  );
};
