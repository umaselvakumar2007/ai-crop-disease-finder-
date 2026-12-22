import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = 'relative overflow-hidden bg-[#E7F2EA]',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${wrapperClassName} flex flex-col items-center justify-center bg-gradient-to-br from-[#DCFCE7] via-[#EEF8F0] to-[#D1FAE5] text-[#166534] p-4`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-8 h-8 opacity-75 mb-2" strokeWidth={1.6} />
        <span className="text-xs font-medium text-center opacity-80 line-clamp-2 max-w-[200px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={wrapperClassName}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
