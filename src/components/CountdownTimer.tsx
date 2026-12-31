import React, { useEffect, useState } from 'react';

const FIFTEEN_MINUTES = 15 * 60;

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export const CountdownTimer: React.FC = () => {
  const [secondsLeft, setSecondsLeft] = useState(FIFTEEN_MINUTES);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? FIFTEEN_MINUTES : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  return (
    <div
      className="inline-flex items-center justify-center gap-2 sm:gap-3"
      aria-live="off"
      aria-label={`Tempo restante: ${pad(hours)} horas, ${pad(minutes)} minutos e ${pad(seconds)} segundos`}
    >
      <div className="flex flex-col items-center">
        <div className="min-w-[64px] sm:min-w-[78px] px-3 py-2.5 sm:py-3 rounded-xl bg-[#1C1B1A] text-[#F7F2E7] border border-[#F7F2E7]/20 shadow-lg font-display font-bold text-3xl sm:text-4xl leading-none tabular-nums">
          {pad(hours)}
        </div>
        <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F7F2E7]/85">
          Horas
        </span>
      </div>

      <span className="font-display font-bold text-3xl sm:text-4xl text-[#F7F2E7] pb-5 leading-none">
        :
      </span>

      <div className="flex flex-col items-center">
        <div className="min-w-[64px] sm:min-w-[78px] px-3 py-2.5 sm:py-3 rounded-xl bg-[#1C1B1A] text-[#F7F2E7] border border-[#F7F2E7]/20 shadow-lg font-display font-bold text-3xl sm:text-4xl leading-none tabular-nums">
          {pad(minutes)}
        </div>
        <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F7F2E7]/85">
          Minutos
        </span>
      </div>

      <span className="font-display font-bold text-3xl sm:text-4xl text-[#F7F2E7] pb-5 leading-none">
        :
      </span>

      <div className="flex flex-col items-center">
        <div className="min-w-[64px] sm:min-w-[78px] px-3 py-2.5 sm:py-3 rounded-xl bg-[#1C1B1A] text-[#F7F2E7] border border-[#F7F2E7]/20 shadow-lg font-display font-bold text-3xl sm:text-4xl leading-none tabular-nums">
          {pad(seconds)}
        </div>
        <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F7F2E7]/85">
          Segundos
        </span>
      </div>
    </div>
  );
};
