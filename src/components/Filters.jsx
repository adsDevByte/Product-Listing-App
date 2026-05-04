import styles from './Filters.module.css'

export default function Filters({ search, onSearch, sortBy, onSort, category, onCategory, categories, resultCount }) {
  return (
    <div className={styles.filters}>
      <div className={styles.left}>
        <div className={styles.searchBox}>
          <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={e => onSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearSearch} onClick={() => onSearch('')}>✕</button>
          )}
        </div>
        <div className={styles.cats}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.catBtn} ${category === cat ? styles.catBtnActive : ''}`}
              onClick={() => onCategory(cat)}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.right}>
        <span className={styles.count}>{resultCount} products</span>
        <select className={styles.sort} value={sortBy} onChange={e => onSort(e.target.value)}>
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>
    </div>
  )
}
