import React from 'react';
import { ArrowRight } from 'lucide-react';
import { buildCheckoutUrl, scrollToPlans } from '../utils/utm';

interface CtaButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
  size?: 'md' | 'lg';
  pulse?: boolean;
}

export const CtaButton: React.FC<CtaButtonProps> = ({
  children,
  href,
  onClick,
  className = '',
  fullWidth = false,
  size = 'lg',
  pulse = false,
}) => {
  const sizeClasses =
    size === 'lg'
      ? 'px-7 py-4 sm:px-9 sm:py-5 text-base sm:text-lg min-h-[56px]'
      : 'px-6 py-3.5 sm:px-8 sm:py-4 text-base min-h-[52px]';

  const baseClasses = [
    'inline-flex items-center justify-center gap-2.5 rounded-xl font-bold tracking-wide text-white',
    'bg-[#1DB954] hover:bg-[#17A349] active:scale-[0.985]',
    'shadow-[0_10px_28px_-6px_rgba(29,185,84,0.45)] hover:shadow-[0_14px_32px_-6px_rgba(29,185,84,0.55)]',
    'transition-all duration-150 cursor-pointer text-center leading-tight',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1DB954]/40',
    sizeClasses,
    fullWidth ? 'w-full' : 'w-full sm:w-auto',
    pulse ? 'animate-cta-pulse' : '',
    className,
  ].join(' ');

  if (href) {
    const finalHref = buildCheckoutUrl(href);
    return (
      <a
        href={finalHref}
        data-checkout-url={href}
        onClick={(e) => {
          e.currentTarget.href = buildCheckoutUrl(href);
        }}
        className={baseClasses}
        rel="noopener noreferrer"
      >
        <span>{children}</span>
        <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick ?? scrollToPlans}
      className={baseClasses}
    >
      <span>{children}</span>
      <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
    </button>
  );
};
