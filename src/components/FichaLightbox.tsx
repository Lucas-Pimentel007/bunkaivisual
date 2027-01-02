import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { FichaItem } from '../data/content';

interface FichaLightboxProps {
  fichas: FichaItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}

export const FichaLightbox: React.FC<FichaLightboxProps> = ({
  fichas,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % fichas.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + fichas.length) % fichas.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, fichas.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;

  const current = fichas[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1C1B1A]/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada: ${current.label}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between text-[#F7F2E7] px-1">
          <span className="text-sm font-semibold tabular-nums">
            {current.label} · {activeIndex + 1} / {fichas.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ampliação"
            className="w-10 h-10 rounded-full bg-[#F7F2E7]/15 hover:bg-[#F7F2E7]/25 text-[#F7F2E7] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative w-full rounded-xl bg-[#F7F2E7] p-2 sm:p-3 shadow-2xl flex items-center justify-center">
          <img
            src={current.lightboxSrc}
            width={current.id === 1 ? 800 : 480}
            height={current.id === 1 ? 1131 : 678}
            decoding="async"
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="max-h-[78vh] w-auto object-contain rounded-lg"
          />

          <button
            type="button"
            onClick={() =>
              onChangeIndex((activeIndex - 1 + fichas.length) % fichas.length)
            }
            aria-label="Ficha anterior"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1C1B1A]/80 hover:bg-[#B3271E] text-[#F7F2E7] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % fichas.length)}
            aria-label="Próxima ficha"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1C1B1A]/80 hover:bg-[#B3271E] text-[#F7F2E7] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
