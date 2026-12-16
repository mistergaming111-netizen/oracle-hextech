import { useEffect, useState, type CSSProperties } from 'react';
import { loadingUrl, portraitUrl, splashUrl } from '../data/champions';
import { HexFallback } from './HexFallback';

interface Props {
  id: string;
  /** Texte alternatif : laissez vide dans les modes où le nom doit rester secret. */
  alt?: string;
  variant?: 'portrait' | 'splash' | 'loading';
  /** numéro de skin (splash uniquement) */
  skin?: number;
  className?: string;
  imgClassName?: string;
  imgStyle?: CSSProperties;
  eager?: boolean;
  onLoad?: () => void;
}

export function ChampionImage({ id, alt = '', variant = 'portrait', skin = 0, className = '', imgClassName = '', imgStyle, eager, onLoad }: Props) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const src = variant === 'portrait' ? portraitUrl(id) : variant === 'loading' ? loadingUrl(id, skin) : splashUrl(id, skin);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  return (
    <div className={`${/\b(absolute|fixed|sticky)\b/.test(className) ? '' : 'relative'} overflow-hidden bg-void-2 ${className}`}>
      {!loaded && !failed && <div className="hx-shimmer absolute inset-0" aria-hidden />}
      {failed ? (
        <HexFallback label={alt || undefined} />
      ) : (
        <img
          key={src}
          src={src}
          alt={alt}
          draggable={false}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => {
            setLoaded(true);
            onLoad?.();
          }}
          onError={() => setFailed(true)}
          className={`h-full w-full select-none object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
          style={imgStyle}
        />
      )}
    </div>
  );
}
