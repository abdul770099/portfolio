import { useState } from 'react';
import { Code2 } from 'lucide-react';

interface ProjectImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ProjectImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0E1A30] via-[#112447] to-[#081224] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <Code2 className="mb-3 h-8 w-8 text-blue-400" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-200">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
