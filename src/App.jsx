import { useState, useEffect, useCallback } from 'react'
import Header from './components/Header'
import Filters from './components/Filters'
import ProductGrid from './components/ProductGrid'
import Pagination from './components/Pagination'
import styles from './App.module.css'

const API_BASE = 'https://api.freeapi.app/api/v1/public/randomproducts'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [category, setCategory] = useState('all')
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wishlist') || '[]') }
    catch { return [] }
  })
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const fetchProducts = useCallback(async (pageNum = 1) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE}?page=${pageNum}&limit=12`)
      if (!res.ok) throw new Error(`HTTP error ${res.status}`)
      const json = await res.json()
      const data = json.data
      setProducts(data.data || [])
      setTotalPages(data.totalPages || 1)
    } catch (e) {
      setError(e.message || 'Failed to fetch products')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchProducts(page) }, [page, fetchProducts])

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 2500)
  }

  const toggleWishlist = (id) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]
    )
  }

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
    showToast(`"${product.title.slice(0, 24)}…" added to cart`)
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  const categories = ['all', ...new Set(products.map(p => p.category).filter(Boolean))]

  let displayed = [...products]
  if (search.trim()) {
    displayed = displayed.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase())
    )
  }
  if (category !== 'all') {
    displayed = displayed.filter(p => p.category === category)
  }
  if (sortBy === 'price-asc') displayed.sort((a, b) => a.price - b.price)
  else if (sortBy === 'price-desc') displayed.sort((a, b) => b.price - a.price)
  else if (sortBy === 'rating') displayed.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
  else if (sortBy === 'name') displayed.sort((a, b) => a.title.localeCompare(b.title))

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <div className={styles.app}>
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartOpen={() => setCartOpen(true)}
      />

      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>Discover Products</h1>
          <p className={styles.heroSub}>Curated picks from our latest collection</p>
        </div>

        <div className={styles.container}>
          <Filters
            search={search}
            onSearch={setSearch}
            sortBy={sortBy}
            onSort={setSortBy}
            category={category}
            onCategory={setCategory}
            categories={categories}
            resultCount={displayed.length}
          />

          <ProductGrid
            products={displayed}
            loading={loading}
            error={error}
            wishlist={wishlist}
            onWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onRetry={() => fetchProducts(page)}
          />

          {!loading && !error && (
            <Pagination page={page} totalPages={totalPages} onPage={setPage} />
          )}
        </div>
      </main>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className={styles.overlay} onClick={() => setCartOpen(false)}>
          <aside className={styles.cartDrawer} onClick={e => e.stopPropagation()}>
            <div className={styles.cartHeader}>
              <h2>Your Cart {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}</h2>
              <button className={styles.closeBtn} onClick={() => setCartOpen(false)}>✕</button>
            </div>
            {cart.length === 0 ? (
              <div className={styles.cartEmpty}>
                <span className={styles.cartEmptyIcon}>🛒</span>
                <p>Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className={styles.cartItems}>
                  {cart.map(item => (
                    <div key={item.id} className={styles.cartItem}>
                      <img src={item.thumbnail || item.images?.[0]} alt={item.title} />
                      <div className={styles.cartItemInfo}>
                        <p className={styles.cartItemTitle}>{item.title.slice(0, 40)}</p>
                        <p className={styles.cartItemPrice}>${(item.price * item.qty).toFixed(2)} <span>×{item.qty}</span></p>
                      </div>
                      <button className={styles.cartRemove} onClick={() => removeFromCart(item.id)}>✕</button>
                    </div>
                  ))}
                </div>
                <div className={styles.cartFooter}>
                  <div className={styles.cartTotal}>
                    <span>Total</span>
                    <strong>${cartTotal.toFixed(2)}</strong>
                  </div>
                  <button className={styles.checkoutBtn}>Checkout</button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className={`${styles.toast} ${styles[toast.type]}`}>
          <span>✓</span> {toast.msg}
        </div>
      )}
    </div>
  )
}
