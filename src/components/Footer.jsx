import React from 'react';
import { ArrowUpRight, ArrowUp, Mail, Globe, CodeXml } from 'lucide-react';
import { CrownLogo, CrownMark, ProductIcon } from './CrownLogo';
import { PRODUCTS } from '../data/products';
import { OWNER } from '../data/profile';
import { LINKS } from '../data/developer';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const EXPLORE = [
  { href: '#products', label: 'Products' },
  { href: '#studio', label: 'Demos' },
  { href: '#architecture', label: 'Ecosystem' },
  { href: '#developer', label: 'About the developer' },
];

const LIVE = [
  { href: LINKS.projects, label: 'All my projects' },
  { href: 'https://crown-db.vercel.app/docs/overview', label: 'Crown DB docs' },
  { href: 'https://crown-sync-beryl.vercel.app/', label: 'Crown Sync' },
  { href: 'https://board0.vercel.app/', label: 'Crown Board' },
  { href: 'https://crown-kit.vercel.app/', label: 'Crown Kit' },
  { href: 'https://spendp.vercel.app/', label: 'CrownLedger' },
];

const SOCIAL = [
  { href: LINKS.portfolio, label: 'Portfolio', icon: Globe },
  { href: LINKS.github, label: 'GitHub', icon: CodeXml },
  { href: LINKS.email, label: 'Email', icon: Mail },
];

export function Footer() {
  return (
    <footer className="crown-footer">
      <div className="container">
        <div className="footer-cta">
          <CrownMark size={48} />
          <div>
            <h2>Have an idea to build?</h2>
            <p>Write to {OWNER.name} or take a look at the rest of the work</p>
          </div>
          <div className="footer-cta-actions">
            <a href={LINKS.email} className="btn btn-primary btn-lg">
              <Mail size={18} strokeWidth={1.5} /> Let's talk
            </a>
            <a href={LINKS.portfolio} {...external} className="btn btn-secondary btn-lg">
              View portfolio <ArrowUpRight size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" aria-label="Back to top">
              <CrownLogo size={28} />
            </a>
            <p>A database, a phone notification bridge, a nutrition app, a Web3 tool, a design canvas and an expense tracker by {OWNER.name}</p>
            <ul className="footer-social">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} {...(s.href.startsWith('mailto:') ? {} : external)} aria-label={s.label} title={s.label}>
                    <s.icon size={18} strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Product demos">
            <h3>Products</h3>
            <ul>
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <a href={`#demo-${p.id}`}>
                    <ProductIcon id={p.id} size={24} />
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Page sections">
            <h3>Explore</h3>
            <ul>
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Live sites">
            <h3>Live sites</h3>
            <ul>
              {LIVE.map((l) => (
                <li key={l.href}>
                  <a href={l.href} {...external}>
                    {l.label} <ArrowUpRight size={16} strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {OWNER.name}
          </span>
          <a href="#top">
            Back to top <ArrowUp size={16} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
