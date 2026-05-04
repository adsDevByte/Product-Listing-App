import { useState } from 'react'
import styles from './ProductCard.module.css'

function StarRating({ rate, count }) {
  const stars = Math.round(rate || 0)
  return (
    <div className={styles.rating}>
      <div className={styles.stars}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < stars ? styles.starFilled : styles.starEmpty}>★</span>
        ))}
      </div>
      <span className={styles.ratingCount}>({count || 0})</span>
    </div>
  )
}

export default function ProductCard({ product, wishlisted, onWishlist, onAddToCart }) {
  const [imgError, setImgError] = useState(false)
  const [adding, setAdding] = useState(false)

  const img = product.thumbnail || product.images?.[0]
  const price = product.price?.toFixed(2)
  const originalPrice = product.discountPercentage
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null

  const handleAddToCart = async () => {
    setAdding(true)
    onAddToCart()
    setTimeout(() => setAdding(false), 800)
  }

  return (
    <article className={styles.card}>
      <div className={styles.imgWrap}>
        {!imgError && img ? (
          <img
            src={img}
            alt={product.title}
            className={styles.img}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className={styles.imgFallback}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
        )}
        {product.discountPercentage > 0 && (
          <span className={styles.badge}>-{Math.round(product.discountPercentage)}%</span>
        )}
        <button
          className={`${styles.wishBtn} ${wishlisted ? styles.wishBtnActive : ''}`}
          onClick={onWishlist}
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      <div className={styles.body}>
        {product.category && (
          <span className={styles.category}>{product.category}</span>
        )}
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.desc}>{product.description}</p>

        {product.rating && (
          <StarRating rate={product.rating.rate} count={product.rating.count} />
        )}

        <div className={styles.footer}>
          <div className={styles.prices}>
            <span className={styles.price}>${price}</span>
            {originalPrice && (
              <span className={styles.originalPrice}>${originalPrice}</span>
            )}
          </div>
          <button
            className={`${styles.addBtn} ${adding ? styles.addBtnAdding : ''}`}
            onClick={handleAddToCart}
            disabled={adding}
          >
            {adding ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
