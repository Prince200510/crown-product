import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowUpRight,
  Sun,
  Moon,
  Terminal,
  Layers,
  UserRound,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductIcon } from './CrownLogo';

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onSelectProduct,
  onJumpStudio,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(t);
    }
  }, [open]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) {
          setQuery('');
          onClose();
        } else {
          onJumpStudio('__open__');
        }
      } else if (e.key === 'Escape' && open) {
        setQuery('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, onJumpStudio]);

  const q = query.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.shortTag.toLowerCase().includes(q) ||
      p.platform.toLowerCase().includes(q)
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="cmd-dialog"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Crown Command Palette"
          >
            <div className="cmd-input-row">
              <Search size={18} strokeWidth={1.5} />
              <input
                ref={inputRef}
                type="text"
                className="cmd-input"
                placeholder="Search products"
                aria-label="Search products"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <kbd>Esc</kbd>
            </div>

            <div className="cmd-results">
              {filteredProducts.length > 0 && (
                <div className="cmd-group">
                  <div className="cmd-group-label">Products</div>
                  {filteredProducts.map((p) => (
                    <div key={p.id} className="cmd-item-row">
                      <button
                        type="button"
                        className="cmd-item"
                        onClick={() => {
                          onSelectProduct(p);
                          onClose();
                        }}
                      >
                        <ProductIcon id={p.id} size={28} />
                        <div className="cmd-item-text">
                          <span className="cmd-item-title">{p.name}</span>
                          <span className="cmd-item-sub">
                            {p.platform} · {p.shortTag}
                          </span>
                        </div>
                        <span className="quiet-meta">Details</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary cmd-studio-jump"
                        onClick={() => {
                          onJumpStudio(p.id);
                          onClose();
                        }}
                        title={`Watch the ${p.name} demo`}
                      >
                        Watch demo
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="cmd-group">
                <div className="cmd-group-label">Actions</div>
                <button
                  type="button"
                  className="cmd-item"
                  onClick={() => {
                    onToggleTheme();
                    onClose();
                  }}
                >
                  <span className="cmd-action-icon">
                    {theme === 'light' ? <Moon size={16} strokeWidth={1.5} /> : <Sun size={16} strokeWidth={1.5} />}
                  </span>
                  <div className="cmd-item-text">
                    <span className="cmd-item-title">
                      Switch to {theme === 'light' ? 'dark' : 'light'} theme
                    </span>
                    <span className="cmd-item-sub">Changes the whole site</span>
                  </div>
                </button>

                <a
                  href="#studio"
                  className="cmd-item"
                  onClick={handleClose}
                >
                  <span className="cmd-action-icon">
                    <Terminal size={16} strokeWidth={1.5} />
                  </span>
                  <div className="cmd-item-text">
                    <span className="cmd-item-title">Watch the demos</span>
                    <span className="cmd-item-sub">Walkthroughs of all {PRODUCTS.length} apps</span>
                  </div>
                </a>

                <a
                  href="#architecture"
                  className="cmd-item"
                  onClick={handleClose}
                >
                  <span className="cmd-action-icon">
                    <Layers size={16} strokeWidth={1.5} />
                  </span>
                  <div className="cmd-item-text">
                    <span className="cmd-item-title">View the ecosystem</span>
                    <span className="cmd-item-sub">How the desktop and web apps connect</span>
                  </div>
                </a>

                <a href="#developer" className="cmd-item" onClick={handleClose}>
                  <span className="cmd-action-icon">
                    <UserRound size={16} strokeWidth={1.5} />
                  </span>
                  <div className="cmd-item-text">
                    <span className="cmd-item-title">About the developer</span>
                    <span className="cmd-item-sub">Experience, awards and more projects</span>
                  </div>
                </a>

                <a
                  href="https://crown-db.vercel.app/docs/overview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cmd-item"
                  onClick={handleClose}
                >
                  <span className="cmd-action-icon">
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </span>
                  <div className="cmd-item-text">
                    <span className="cmd-item-title">Crown DB Documentation</span>
                    <span className="cmd-item-sub">crown-db.vercel.app</span>
                  </div>
                </a>
              </div>

            </div>

            <div className="cmd-footer">
              <span className="quiet-meta">Open or close search</span>
              <kbd>Ctrl K</kbd>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
