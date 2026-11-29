import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { ProductIcon } from './CrownLogo';
import { ProductPreview } from './ProductPreviews';

export function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-title"
          >
            <div className="modal-header">
              <div className="modal-identity">
                <ProductIcon id={product.id} size={44} />
                <div>
                  <div className="modal-title-row">
                    <h3 id="modal-product-title" className="modal-title">
                      {product.name}
                    </h3>
                    <span className="quiet-meta">{product.status}</span>
                  </div>
                  <p className="modal-short-tag">{product.shortTag}</p>
                </div>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close product details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body-grid">
              <div className="modal-info-col">
                <p className="modal-description">{product.description}</p>

                <div className="modal-highlights">
                  <div className="modal-section-label">Key capabilities</div>
                  <ul>
                    {product.highlights.map((item) => (
                      <li key={item}>
                        <Check size={16} strokeWidth={1.5} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-stack">
                  <div className="modal-section-label">Built with</div>
                  <div className="modal-stack-list">
                    {product.stack.map((tech) => (
                      <span key={tech} className="stack-tag font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-preview-col">
                <ProductPreview id={product.id} />

                <div className="modal-color-row">
                  <span className="modal-color-dot" style={{ background: product.accent }} />
                  <span>Accent color</span>
                  <span className="modal-color-hex font-mono">{product.accent}</span>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Close
              </button>

              {product.liveUrl && (
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>{product.ctaLabel}</span>
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
