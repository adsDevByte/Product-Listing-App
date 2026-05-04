import styles from './Pagination.module.css'

export default function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null

  const pages = []
  const delta = 2
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
      pages.push(i)
    }
  }

  const withEllipsis = []
  pages.forEach((p, i) => {
    if (i > 0 && p - pages[i - 1] > 1) withEllipsis.push('…')
    withEllipsis.push(p)
  })

  return (
    <nav className={styles.pagination}>
      <button
        className={styles.navBtn}
        onClick={() => onPage(page - 1)}
        disabled={page === 1}
      >
        ← Prev
      </button>
      <div className={styles.pages}>
        {withEllipsis.map((p, i) =>
          p === '…' ? (
            <span key={`e${i}`} className={styles.ellipsis}>…</span>
          ) : (
            <button
              key={p}
              className={`${styles.pageBtn} ${p === page ? styles.pageBtnActive : ''}`}
              onClick={() => onPage(p)}
            >
              {p}
            </button>
          )
        )}
      </div>
      <button
        className={styles.navBtn}
        onClick={() => onPage(page + 1)}
        disabled={page === totalPages}
      >
        Next →
      </button>
    </nav>
  )
}
