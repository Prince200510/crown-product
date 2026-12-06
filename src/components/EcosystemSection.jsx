import React from 'react';
import { Terminal, Globe, Smartphone, Wallet } from 'lucide-react';
import { CrownLogo, ProductIcon } from './CrownLogo';
import { PRODUCTS } from '../data/products';

const NODES = [
  { id: 'crown-nutritions', x: 24, y: 16 },
  { id: 'crown-sync', x: 76, y: 16 },
  { id: 'crown-db', x: 18, y: 50 },
  { id: 'crown-ledger', x: 82, y: 50 },
  { id: 'crown-kit', x: 24, y: 84 },
  { id: 'crown-board', x: 76, y: 84 },
];

export function EcosystemSection({ onSelectProduct }) {
  return (
    <section id="architecture" className="section">
      <div className="container">
        <div className="ecosystem-grid">
          <div>
            <h2 className="section-title">Six tools from one developer</h2>
            <p className="section-subtitle">
              Two tools are for writing software, one is for designing it, one tracks your
              expenses and savings, and two work with your Android phone
            </p>

            <div className="eco-list">
              <div className="eco-item">
                <h4>
                  <Terminal size={16} strokeWidth={1.5} />
                  For building
                </h4>
                <p>Crown DB stores your app's data. Crown Kit scaffolds Web3 projects</p>
              </div>
              <div className="eco-item">
                <h4>
                  <Globe size={16} strokeWidth={1.5} />
                  For designing
                </h4>
                <p>Crown Board holds diagrams, schemas, code and tables on one canvas</p>
              </div>
              <div className="eco-item">
                <h4>
                  <Smartphone size={16} strokeWidth={1.5} />
                  On Android
                </h4>
                <p>Crown Sync and Crown Nutritions both have Android apps</p>
              </div>
              <div className="eco-item">
                <h4>
                  <Wallet size={16} strokeWidth={1.5} />
                  Personal finance
                </h4>
                <p>CrownLedger tracks daily expenses, 84-day heatmaps and bank-wise FD maturity</p>
              </div>
            </div>
          </div>

          <div className="hub-card">
            <svg className="hub-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {NODES.map((n) => (
                <line
                  key={n.id}
                  x1="50"
                  y1="50"
                  x2={n.x}
                  y2={n.y}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>

            <div className="hub-core">
              <CrownLogo size={32} showText={false} />
              <span className="hub-core-label">Crown</span>
              <span className="font-mono hub-core-sub">{PRODUCTS.length} products</span>
            </div>

            {NODES.map((n) => {
              const prod = PRODUCTS.find((p) => p.id === n.id);
              if (!prod) return null;
              return (
                <button
                  key={n.id}
                  type="button"
                  className="hub-node"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  onClick={() => onSelectProduct(prod)}
                >
                  <ProductIcon id={prod.id} size={32} />
                  <span className="hub-node-text">
                    <strong>{prod.name}</strong>
                    <span>{prod.kind}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
