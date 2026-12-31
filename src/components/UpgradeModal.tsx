import React, { useEffect } from 'react';
import { X, ArrowRight, Check, Sparkles } from 'lucide-react';
import { CHECKOUT_URLS } from '../data/content';
import { buildCheckoutUrl } from '../utils/utm';

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
}

const MODAL_BONUS_LIST = [
  'Defesa Pessoal do Goju-Ryu',
  'Bunkai em Dupla: 12 Roteiros',
  'Simulado da Banca de Bunkai',
  'Mapa do Kata (Embusen)',
  'Certificado de Conclusão',
];

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const popupCompleteUrl = buildCheckoutUrl(CHECKOUT_URLS.popupCompleto);
  const basicUrl = buildCheckoutUrl(CHECKOUT_URLS.basico);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1B1A]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#F7F2E7] text-[#1C1B1A] border-2 border-[#C69A3A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="bg-[#B3271E] px-5 py-3 pr-12 text-[#F7F2E7] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#E5C97B] shrink-0" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            Oferta exclusiva antes de finalizar
          </span>
        </div>

        {/* Close X button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar pop-up"
          className="absolute top-2.5 right-3 w-9 h-9 rounded-full bg-[#1C1B1A]/25 hover:bg-[#1C1B1A]/45 text-[#F7F2E7] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F2E7]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <h3
            id="upgrade-modal-title"
            className="font-display font-extrabold text-3xl sm:text-[34px] leading-[1.08] text-[#1C1B1A] text-center"
          >
            Espera! Leve o Plano Completo por{' '}
            <span className="text-[#B3271E] whitespace-nowrap">R$ 22,90</span>
          </h3>

          <p className="mt-3 text-sm sm:text-base text-[#1C1B1A]/85 leading-relaxed text-center">
            Por só <strong className="text-[#1C1B1A]">R$ 5,00 a mais</strong> que
            o Básico, você leva as 120 fichas + os 5 bônus: Defesa Pessoal,
            Bunkai em Dupla, Simulado da Banca, Mapa do Kata e Certificado.
          </p>

          <ul className="mt-5 rounded-xl bg-white border border-[#14555A]/20 p-4 space-y-2">
            {MODAL_BONUS_LIST.map((bonus) => (
              <li
                key={bonus}
                className="flex items-center gap-2.5 text-sm font-medium text-[#1C1B1A]"
              >
                <span className="w-5 h-5 rounded-full bg-[#1DB954]/15 text-[#148A3D] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                </span>
                <span>{bonus}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col items-center gap-3">
            <a
              href={popupCompleteUrl}
              data-checkout-url={CHECKOUT_URLS.popupCompleto}
              onClick={(e) => {
                e.currentTarget.href = buildCheckoutUrl(CHECKOUT_URLS.popupCompleto);
              }}
              rel="noopener noreferrer"
              className="animate-cta-pulse w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1DB954] hover:bg-[#17A349] active:scale-[0.985] text-white font-bold text-base sm:text-lg px-6 py-4 min-h-[56px] shadow-[0_10px_28px_-6px_rgba(29,185,84,0.45)] transition-all duration-150 text-center leading-tight"
            >
              <span>QUERO O COMPLETO POR R$ 22,90</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={basicUrl}
              data-checkout-url={CHECKOUT_URLS.basico}
              onClick={(e) => {
                e.currentTarget.href = buildCheckoutUrl(CHECKOUT_URLS.basico);
              }}
              rel="noopener noreferrer"
              className="text-sm text-[#6B655C] hover:text-[#1C1B1A] underline underline-offset-4 py-2 px-3 transition-colors text-center"
            >
              Não, quero só o Básico por R$ 17,90
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
