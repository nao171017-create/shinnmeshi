import { MapPinned, RotateCw } from 'lucide-react';
import type { Shop } from '../types';
import { trackMapOpen } from '../utils/analytics';
import { getCategoryLabel } from '../utils/roulette';

type ResultCardProps = {
  shop: Shop | null;
  isSpinning: boolean;
  onSpinAgain: () => void;
};

export function ResultCard({ shop, isSpinning, onSpinAgain }: ResultCardProps) {
  if (!shop) {
    return null;
  }

  return (
    <section className="result-card" aria-label="ルーレット結果">
      <p className="result-label">今日の候補</p>
      <h2>{shop.name}</h2>
      <div className="meta-row">
        <span>{shop.area}</span>
        <span>{getCategoryLabel(shop.category)}</span>
      </div>
      {shop.tags.length > 0 ? (
        <div className="tag-row" aria-label="タグ">
          {shop.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      ) : null}
      <p className="shop-description">{shop.description}</p>
      <div className="result-actions">
        <a
          className="map-button"
          href={shop.googleMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackMapOpen(shop)}
        >
          <MapPinned size={20} aria-hidden="true" />
          Googleマップを開く
        </a>
        <button className="secondary-spin-button" type="button" onClick={onSpinAgain} disabled={isSpinning}>
          <RotateCw size={20} aria-hidden="true" />
          もう一回まわす
        </button>
      </div>
    </section>
  );
}
