import ProductCard from './ProductCard'
import styles from './ProductGrid.module.css'

export default function ProductGrid({ products, loading, error, wishlist, onWishlist, onAddToCart, onRetry }) {
  if (loading) return (
    <div className={styles.grid}>
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className={styles.skeleton}>
          <div className={styles.skeletonImg} />
          <div className={styles.skeletonBody}>
            <div className={styles.skeletonLine} style={{ width: '60%' }} />
            <div className={styles.skeletonLine} style={{ width: '90%', height: '12px' }} />
            <div className={styles.skeletonLine} style={{ width: '40%' }} />
          </div>
        </div>
      ))}
    </div>
  )

  if (error) return (
    <div className={styles.errorState}>
      <span className={styles.errorIcon}>⚠</span>
      <h3>Failed to load products</h3>
      <p>{error}</p>
      <button className={styles.retryBtn} onClick={onRetry}>Try Again</button>
    </div>
  )

  if (products.length === 0) return (
    <div className={styles.emptyState}>
      <span className={styles.emptyIcon}>🔍</span>
      <h3>No products found</h3>
      <p>Try adjusting your filters or search query</p>
    </div>
  )

  return (
    <div className={styles.grid}>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          wishlisted={wishlist.includes(product.id)}
          onWishlist={() => onWishlist(product.id)}
          onAddToCart={() => onAddToCart(product)}
        />
      ))}
    </div>
  )
}
