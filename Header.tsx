import { useEffect, useMemo } from 'react';
import type { Ad } from '../types';
import { trackAdClick, trackAdImpression } from '../utils/analytics';

type AdBannerProps = {
  ads: Ad[];
  position: 'top' | 'bottom';
};

export function AdBanner({ ads, position }: AdBannerProps) {
  const ad = useMemo(
    () => ads.find((item) => item.isActive && item.position.toLowerCase() === position),
    [ads, position],
  );

  useEffect(() => {
    if (ad) {
      trackAdImpression(ad);
    }
  }, [ad]);

  if (!ad) {
    return null;
  }

  return (
    <aside className={`ad-banner ad-${position}`} aria-label={`${position}広告`}>
      <span className="ad-label">PR</span>
      <a
        href={ad.linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackAdClick(ad)}
      >
        <img src={ad.imageUrl} alt={ad.title} loading={position === 'bottom' ? 'lazy' : 'eager'} />
      </a>
    </aside>
  );
}
