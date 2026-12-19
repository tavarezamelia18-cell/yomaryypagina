import { useState } from 'react';

interface ImagenResilienteProps {
  src?: string;
  alt: string;
  titulo: string;
  colorBase?: string;
  colorAcento?: string;
  className?: string;
}

export function ImagenResiliente({
  src,
  alt,
  titulo,
  colorBase = '#F4F1EA',
  colorAcento = '#C8102E',
  className = '',
}: ImagenResilienteProps) {
  const [errorCarga, setErrorCarga] = useState(false);

  if (src && !errorCarga) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setErrorCarga(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center p-6 select-none bg-zinc-100 ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-24 h-24 mb-2"
        aria-hidden="true"
      >
        <circle cx="60" cy="44" r="24" fill={colorBase} stroke="#18181B" strokeWidth="1.5" />
        <path
          d="M42 42 C46 30, 58 27, 68 31"
          fill="none"
          stroke={colorAcento}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M39 58 L60 104 L81 58 Z"
          fill="#E6C28B"
          stroke="#18181B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M46 70 L74 70 M51 82 L69 82"
          stroke="#B98E52"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-xs font-medium text-zinc-600 text-center max-w-[180px] truncate">
        {titulo}
      </span>
    </div>
  );
}
