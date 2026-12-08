/**
 * PosterArtwork Component
 * Displays movie poster with smooth loading state and cinema photography fallback
 */

import { memo, useState } from 'react';
import { Film } from 'lucide-react';
import theaterScreenImg from '../../assets/cinema/theater-screen.jpg';

const PosterImage = ({ src, alt, imgClassName, onError }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <div className="absolute inset-0 bg-graphite-100 animate-pulse" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={onError}
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </>
  );
};

const PosterArtwork = ({
  src,
  alt,
  title,
  year,
  type,
  className = '',
  imgClassName = '',
}) => {
  const [failedSrc, setFailedSrc] = useState(null);

  const hasValidPoster = Boolean(src) && failedSrc !== src;

  if (!hasValidPoster) {
    return (
      <div
        className={`relative w-full h-full bg-graphite-300 flex flex-col items-center justify-between p-4 select-none border-b border-graphite-50/40 overflow-hidden ${className}`}
      >
        {/* Subtle real cinema room backdrop */}
        <img
          src={theaterScreenImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-40 transition-opacity duration-300"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-graphite-400/75"
        />

        {/* Top film perforation row */}
        <div className="relative z-10 w-full flex items-center justify-between gap-1.5 opacity-60">
          {Array.from({ length: 5 }).map((_, idx) => (
            <span key={idx} className="h-1.5 w-4 rounded-sm bg-graphite-50" />
          ))}
        </div>

        {/* Center emblem */}
        <div className="relative z-10 flex flex-col items-center text-center px-2 my-auto">
          <div className="w-11 h-11 rounded-2xl bg-graphite-200/90 border border-sunshine-400/45 flex items-center justify-center mb-3 shadow-card">
            <Film size={20} className="text-sunshine-400" />
          </div>
          <p className="text-xs font-semibold text-cloud-200 line-clamp-3 leading-snug">
            {title || alt || 'Untitled'}
          </p>
          {(year || type) && (
            <span className="mt-1.5 text-[11px] font-mono-meta text-sunshine-400 capitalize">
              {[type, year].filter(Boolean).join(' · ')}
            </span>
          )}
        </div>

        {/* Bottom film perforation row */}
        <div className="relative z-10 w-full flex items-center justify-between gap-1.5 opacity-60">
          {Array.from({ length: 5 }).map((_, idx) => (
            <span key={idx} className="h-1.5 w-4 rounded-sm bg-graphite-50" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-graphite-300 overflow-hidden ${className}`}>
      <PosterImage
        key={src}
        src={src}
        alt={alt || title}
        imgClassName={imgClassName}
        onError={() => setFailedSrc(src)}
      />
    </div>
  );
};

export default memo(PosterArtwork);
