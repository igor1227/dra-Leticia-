import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Leticia Silva',
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#FAF7F2] text-[#2B251F] p-6 text-center ${className}`}
      >
        <span className="font-serif text-lg font-semibold tracking-tight">
          {fallbackLabel}
        </span>
        <span className="mt-1 text-xs text-[#665B50]">
          Implantodontia · Uberlândia/MG
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      fetchPriority={fetchPriority}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
