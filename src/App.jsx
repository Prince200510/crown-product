import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductsSection } from './components/ProductsSection';
import { Demos } from './components/demos/Demos';
import { EcosystemSection } from './components/EcosystemSection';
import { DeveloperSection } from './components/DeveloperSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CommandPalette } from './components/CommandPalette';
import { Aurora, Marquee, useInteractiveEffects } from './components/effects/Effects';
import { CustomCursor } from './components/effects/CustomCursor';
import './App.css';
import './aurora.css';
import './filled.css';
import './developer.css';
import './glass.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('crown-theme-v2') || 'dark';
    }
    return 'dark';
  });

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('crown-theme-v2', theme);
  }, [theme]);

  useInteractiveEffects();

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleJumpStudio = useCallback((productId) => {
    if (productId === '__open__') {
      setCmdOpen(true);
      return;
    }
    const el = document.getElementById(`demo-${productId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="crown-app">
      <Aurora />
      <CustomCursor />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectProduct={setSelectedProduct}
        onOpenCommand={() => setCmdOpen(true)}
      />

      <main>
        <Hero />
        <Marquee />
        <ProductsSection
          onSelectProduct={setSelectedProduct}
          onTryStudio={handleJumpStudio}
        />
        <Demos />
        <EcosystemSection onSelectProduct={setSelectedProduct} />
        <DeveloperSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectProduct={setSelectedProduct}
        onJumpStudio={handleJumpStudio}
      />
    </div>
    </MotionConfig>
  );
}
