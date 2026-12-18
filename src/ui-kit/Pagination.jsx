import React from 'react';

// Пагинация с окном страниц и многоточием.
// <Pagination page={1} totalPages={20} onChange={setPage} />

function getPages(page, totalPages) {
  const pages = [];
  const push = (p) => pages.push(p);

  if (totalPages <= 7) {
    for (let p = 1; p <= totalPages; p++) push(p);
    return pages;
  }

  push(1);
  if (page > 3) push('…');
  for (let p = Math.max(2, page - 1); p <= Math.min(totalPages - 1, page + 1); p++) push(p);
  if (page < totalPages - 2) push('…');
  push(totalPages);
  return pages;
}

export default function Pagination({ page, totalPages, onChange, className = '' }) {
  const pages = getPages(page, totalPages);

  const go = (p) => {
    if (p >= 1 && p <= totalPages && p !== page) onChange?.(p);
  };

  return (
    <nav className={['uk-pagination', className].filter(Boolean).join(' ')}>
      <button className="uk-pagination__arrow" disabled={page <= 1} onClick={() => go(page - 1)}>
        ‹
      </button>
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`dots-${i}`} className="uk-pagination__dots">…</span>
        ) : (
          <button
            key={p}
            className={['uk-pagination__page', p === page && 'uk-pagination__page--active']
              .filter(Boolean)
              .join(' ')}
            onClick={() => go(p)}
          >
            {p}
          </button>
        )
      )}
      <button
        className="uk-pagination__arrow"
        disabled={page >= totalPages}
        onClick={() => go(page + 1)}
      >
        ›
      </button>
    </nav>
  );
}
