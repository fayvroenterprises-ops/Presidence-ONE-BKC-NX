import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Presidence One BKC NEX',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  width,
  height,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#07172B] via-[#0C213D] to-[#133056] text-[#FAF8F3] p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#D9B66E] mb-3" strokeWidth={1.25} />
        <p className="font-display text-lg tracking-wide text-[#FAF8F3]">{fallbackTitle}</p>
        <p className="text-xs text-[#CBD5E1] mt-1">LBS Marg, Kurla West, Mumbai</p>
      </div>
    );
  }

  const webpSrc = src.endsWith('.jpg') ? `${src.slice(0, -4)}.webp` : undefined;

  return (
    <picture className="contents">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        width={width}
        height={height}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </picture>
  );
}
