import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fit?: 'contain' | 'cover';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  fit = 'contain',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center rounded-xl bg-[#1C1B1A]/5 border border-[#1C1B1A]/15 ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-8 h-8 text-[#14555A]/70" aria-hidden="true" />
        <span className="text-xs font-medium text-[#6B655C] max-w-[200px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full ${
          fit === 'cover' ? 'object-cover object-top' : 'object-contain'
        } ${className}`}
      />
    </div>
  );
};
