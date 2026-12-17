import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { PRODUCT_CATEGORIES } from '../data/siteData';

export default function ProductsPage() {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState(PRODUCT_CATEGORIES[0].id);

  const totalCount = useMemo(
    () => PRODUCT_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0),
    []
  );

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCT_CATEGORIES;
    return PRODUCT_CATEGORIES.map((cat) => {
      const catMatch = cat.title.toLowerCase().includes(q);
      const items = catMatch
        ? cat.items
        : cat.items.filter((item) =>
            [item.brand, item.subtitle, item.badge, ...item.specs].some((txt) =>
              txt.toLowerCase().includes(q)
            )
          );
      return { ...cat, items };
    }).filter((cat) => cat.items.length > 0);
  }, [query]);

  const visibleCount = useMemo(
    () => filteredCategories.reduce((acc, cat) => acc + cat.items.length, 0),
    [filteredCategories]
  );

  const handleChipClick = (e, id) => {
    e.preventDefault();
    setActiveCat(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="page-hero page-hero-with-bg products">
        <img className="hero-bg-img" src="images/Solar-02.jpeg" alt="" aria-hidden="true" />
        <div className="hero-bg-overlay" aria-hidden="true" />
        <Reveal className="container">
          <h1>Product Portfolio &amp; Approved Brands</h1>
          <p>
            Explore trusted equipment options across solar generation, electrical protection,
            cabling, and earthing systems aligned with industrial and utility specifications.
          </p>
        </Reveal>
      </section>

      <nav className="product-category-nav" aria-label="Product categories">
        <div className="category-scroll-container">
          {PRODUCT_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className={`cat-chip${activeCat === cat.id ? ' active' : ''}`}
              onClick={(e) => handleChipClick(e, cat.id)}
            >
              <span>{cat.chipIcon}</span> {cat.chipLabel}
            </a>
          ))}
        </div>
      </nav>

      <div className="product-toolbar" role="search">
        <div className="product-search-wrap">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by brand, product, or spec (e.g., Tata, Bifacial, MCB, Polycab)..."
            aria-label="Filter products"
          />
          {query && (
            <button
              type="button"
              className="product-search-clear"
              aria-label="Clear search"
              onClick={() => setQuery('')}
            >
              ×
            </button>
          )}
        </div>
        <span className="product-match-count">
          {query
            ? `Showing ${visibleCount} of ${totalCount} product lines`
            : `${totalCount} approved product lines`}
        </span>
      </div>

      <main>
        {filteredCategories.length === 0 ? (
          <div className="product-empty-state">
            <h3>No matching products found</h3>
            <p>Try another brand or keyword, or reset the filter to view all approved equipment.</p>
            <button
              type="button"
              className="btn"
              style={{ marginTop: '1rem' }}
              onClick={() => setQuery('')}
            >
              Show All Products
            </button>
          </div>
        ) : (
          filteredCategories.map((cat) => (
            <section className="section section-blue" id={cat.id} key={cat.id}>
              <div className="container">
                <Reveal className="section-head">
                  <h2>{cat.title}</h2>
                  <p>{cat.subtitle}</p>
                </Reveal>
                <div className="product-grid stagger-grid">
                  {cat.items.map((item, idx) => (
                    <Reveal
                      as="article"
                      key={`${cat.id}-${item.brand}`}
                      className="product-card"
                      style={{ '--i': idx + 1 }}
                    >
                      <span className="product-badge">{item.badge}</span>
                      <div className="product-media">
                        <img src={item.logo} alt={`${item.brand} Logo`} />
                      </div>
                      <div className="product-body">
                        <h3>{item.brand}</h3>
                        <p className="product-subtitle">{item.subtitle}</p>
                        <ul className="product-list">
                          {item.specs.map((spec) => (
                            <li key={spec}>{spec}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="product-actions">
                        <a
                          className="btn-sm btn-outline"
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View details
                        </a>
                        <Link className="btn-sm" to="/contact">
                          Enquire
                        </Link>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          ))
        )}
      </main>
    </>
  );
}
