import React, { useId } from 'react';
import { Database, ArrowLeftRight, Leaf, Code2, Columns3, Wallet } from 'lucide-react';

export function CrownMark({ size = 28 }) {
  const gold = useId();

  return (
    <svg
      className="crown-mark"
      width={Math.round((size * 32) / 28)}
      height={size}
      viewBox="0 0 32 28"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe58a" />
          <stop offset="0.5" stopColor="#ffb020" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gold})`}>
        <path d="M4 20 2.5 8l8 6L16 4l5.5 10 8-6L28 20Z" />
        <circle cx="2.5" cy="7" r="2.5" />
        <circle cx="16" cy="3" r="3" />
        <circle cx="29.5" cy="7" r="2.5" />
        <rect x="4" y="22" width="24" height="5" rx="1.5" />
      </g>
      <g fill="#ffffff">
        <circle cx="10" cy="24.5" r="1.1" />
        <circle cx="16" cy="24.5" r="1.4" />
        <circle cx="22" cy="24.5" r="1.1" />
      </g>
    </svg>
  );
}

export function CrownLogo({ size = 26, showText = true }) {
  return (
    <span className="crown-logo" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <CrownMark size={size} />
      {showText && (
        <span
          style={{
            fontWeight: 600,
            fontSize: size >= 24 ? 18 : 16,
            color: 'var(--text-primary)',
          }}
        >
          Crown
        </span>
      )}
    </span>
  );
}

const PRODUCT_ICONS = {
  'crown-db': Database,
  'crown-sync': ArrowLeftRight,
  'crown-nutritions': Leaf,
  'crown-kit': Code2,
  'crown-board': Columns3,
  'crown-ledger': Wallet,
};

export function ProductIcon({ id, size = 36 }) {
  const IconComp = PRODUCT_ICONS[id] || Database;

  return (
    <span className="product-icon" data-id={id} style={{ width: size, height: size }}>
      <IconComp size={size >= 32 ? 18 : 16} strokeWidth={1.5} />
    </span>
  );
}
