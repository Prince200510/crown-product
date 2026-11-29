import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductIcon } from './CrownLogo';
import { ProductPreview } from './ProductPreviews';

const FILTERS = [
  { id: 'all', label: 'All 5' },
  { id: 'dev', label: 'Developer tools' },
  { id: 'app', label: 'Apps' },
];

function ProductCard({ product, wide, onSelectProduct, onTryStudio }) {
  return (
    <article
      data-id={product.id}
      className={`product-card ${wide ? 'is-wide' : ''}`}
      onClick={() => onSelectProduct(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelectProduct(product);
        }
      }}
    >
      <div className="product-card-top">
        <div className="product-card-identity">
          <ProductIcon id={product.id} size={40} />
          <div style={{ minWidth: 0 }}>
            <h3 className="product-card-name">{product.name}</h3>
            <div className="product-card-platform">{product.platform}</div>
          </div>
        </div>
        <span className="product-card-arrow" aria-hidden="true">
          <ArrowRight size={18} strokeWidth={1.5} />
        </span>
      </div>

      <div className="product-card-preview">
        <ProductPreview id={product.id} />
      </div>

      <div className="product-card-footer">
        <span className="quiet-meta">{product.status}</span>

        <button
          type="button"
          className="card-try-btn"
          onClick={(e) => {
            e.stopPropagation();
            onTryStudio(product.id);
          }}
        >
          Watch demo
        </button>
      </div>
    </article>
  );
}

export function ProductsSection({ onSelectProduct, onTryStudio }) {
  const [filter, setFilter] = useState('all');

  const visibleProducts =
    filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <section id="products" className="section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 className="section-title">Products</h2>
            <p className="section-subtitle">
              Developer tools, web apps and Android apps. Try a card preview, or open a card to
              read more
            </p>
          </div>

          <div className="products-header-right">
            <div className="segmented" role="tablist" aria-label="Filter Crown products">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  className={filter === f.id ? 'mark' : ''}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <a
              href="https://crown-db.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link-btn"
            >
              <span>crown-db.vercel.app</span>
              <ExternalLink size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="products-grid">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              wide={
                filter === 'dev' ||
                (filter === 'all' && (product.id === 'crown-db' || product.id === 'crown-sync'))
              }
              onSelectProduct={onSelectProduct}
              onTryStudio={onTryStudio}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
