import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ChevronDown, ArrowUpRight, Sun, Moon, Search, Menu } from 'lucide-react';
import { CrownLogo, ProductIcon } from './CrownLogo';
import { PRODUCTS } from '../data/products';

export function Navbar({ theme, onToggleTheme, onSelectProduct, onOpenCommand }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimer = useRef(null);
  const pointer = useRef('');
  const { scrollYProgress } = useScroll();
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      clearTimeout(closeTimer.current);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // hover is for mice only, so a tap on a touch screen still toggles the menu
  const hoverOpen = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };

  // a short delay lets the pointer travel to the menu without it vanishing
  const hoverClose = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenuOpen(false), 220);
  };

  const handleToggle = (e) => {
    const byMouse = e.detail > 0 && pointer.current === 'mouse';
    setMenuOpen((prev) => (byMouse ? true : !prev));
  };

  return (
    <header className="crown-nav">
      <motion.div className="scroll-bar" style={{ scaleX: scrollYProgress }} />
      <div className="container crown-nav-inner">
        <a href="#top" className="nav-brand-link" aria-label="Crown Home">
          <CrownLogo size={26} />
        </a>

        <nav className="nav-actions" aria-label="Primary Navigation">
          <div
            className="nav-dropdown-wrap"
            ref={dropdownRef}
            onPointerEnter={hoverOpen}
            onPointerLeave={hoverClose}
            onBlur={(e) => {
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
            }}
          >
            <button
              type="button"
              className="nav-link-btn"
              onPointerDown={(e) => (pointer.current = e.pointerType)}
              onClick={handleToggle}
              aria-expanded={menuOpen}
              aria-label="Products menu"
            >
              <Menu size={18} strokeWidth={1.5} className="nav-menu-label" />
              <span className="nav-label">Products</span>
              <ChevronDown
                className="nav-label"
                size={16}
                strokeWidth={1.5}
                style={{
                  transform: menuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  className="nav-dropdown-menu"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="nav-dropdown-label">Products</div>
                  {PRODUCTS.map((product, index) => (
                    <button
                      key={product.id}
                      data-id={product.id}
                      style={{ '--i': index }}
                      type="button"
                      className="nav-dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        onSelectProduct(product);
                      }}
                    >
                      <ProductIcon id={product.id} size={32} />
                      <div className="nav-dropdown-text">
                        <div className="nav-dropdown-title">{product.name}</div>
                        <div className="nav-dropdown-sub">{product.platform}</div>
                      </div>
                    </button>
                  ))}
                  <div className="nav-dropdown-links" onClick={() => setMenuOpen(false)}>
                    <a href="#studio">Demos</a>
                    <a href="#architecture">Ecosystem</a>
                    <a href="#developer">About the developer</a>
                    <a href="https://crown-db.vercel.app/docs/overview" target="_blank" rel="noopener noreferrer">
                      DB docs
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="#studio" className="nav-link-btn">
            <span>Demos</span>
          </a>

          <a href="#architecture" className="nav-link-btn nav-hide-md">
            <span>Ecosystem</span>
          </a>

          <a href="#developer" className="nav-link-btn nav-hide-md">
            <span>About</span>
          </a>

          <a
            href="https://crown-db.vercel.app/docs/overview"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-btn"
          >
            <span>DB docs</span>
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>

          <button
            type="button"
            className="nav-cmd"
            onClick={onOpenCommand}
            aria-label="Open Command Palette"
          >
            <Search size={16} strokeWidth={1.5} />
            <span>Search</span>
            <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={18} strokeWidth={1.5} /> : <Sun size={18} strokeWidth={1.5} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
