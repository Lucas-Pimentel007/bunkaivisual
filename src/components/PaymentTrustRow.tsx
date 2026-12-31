import React from 'react';
import { Lock, CreditCard, QrCode } from 'lucide-react';

interface PaymentTrustRowProps {
  dark?: boolean;
}

export const PaymentTrustRow: React.FC<PaymentTrustRowProps> = ({
  dark = false,
}) => {
  const mutedText = dark ? 'text-[#F7F2E7]/75' : 'text-[#6B655C]';
  const dividerColor = dark ? 'border-[#F7F2E7]/15' : 'border-[#1C1B1A]/12';

  return (
    <div className={`mt-5 pt-4 border-t ${dividerColor} flex flex-col items-center gap-2.5`}>
      <div className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-medium ${mutedText}`}>
        <span className="inline-flex items-center gap-1.5">
          <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
          Pix
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
          Cartão
        </span>
      </div>

      <div
        className={`inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase ${
          dark ? 'text-[#E5C97B]' : 'text-[#14555A]'
        }`}
      >
        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
        <span>COMPRA 100% SEGURA</span>
      </div>
    </div>
  );
};
