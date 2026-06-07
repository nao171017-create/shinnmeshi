import type { Shop } from '../types';
import { getCategoryLabel } from '../utils/roulette';

type ShopListProps = {
  shops: Shop[];
};

export function ShopList({ shops }: ShopListProps) {
  return (
    <section className="shop-list-section" aria-label="店舗一覧">
      <div className="section-heading-row">
        <h2>店舗一覧</h2>
        <span>{shops.length}件</span>
      </div>

      {shops.length === 0 ? (
        <p className="empty-message">条件に合うお店がありません。</p>
      ) : (
        <div className="shop-list">
          {shops.map((shop) => (
            <article className="shop-card" key={shop.id}>
              {shop.imageUrl ? (
                <img className="shop-image" src={shop.imageUrl} alt={shop.name} loading="lazy" />
              ) : (
                <div className="shop-image placeholder" aria-hidden="true">
                  {shop.name.slice(0, 1)}
                </div>
              )}
              <div className="shop-card-body">
                <h3>{shop.name}</h3>
                <div className="meta-row compact">
                  <span>{shop.area}</span>
                  <span>{getCategoryLabel(shop.category)}</span>
                </div>
                {shop.tags.length > 0 ? (
                  <div className="tag-row compact" aria-label={`${shop.name}のタグ`}>
                    {shop.tags.map((tag) => (
                      <span className="tag" key={`${shop.id}-${tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
                <p>{shop.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
