import React, { useState } from 'react';
import { PhoneCall, MessageSquare, Bell, Check, Plus } from 'lucide-react';
import { KIT_TEMPLATES } from '../data/products';
import { OWNER, currentAge } from '../data/profile';

function MiniWindow({ title, meta, children }) {
  return (
    <div className="mini-window">
      <div className="mini-win-header">
        <span>{title}</span>
        <span>{meta}</span>
      </div>
      <div className="mini-win-body">{children}</div>
    </div>
  );
}

export function CrownDbPreview() {
  return (
    <MiniWindow title="users.tbl" meta="1 row">
      <div className="mini-record" onClick={(e) => e.stopPropagation()}>
        <p className="font-mono mini-query">SELECT * FROM users;</p>
        <div className="mini-db-table">
          <div className="mini-db-row mini-db-head">
            <span>name</span>
            <span>age</span>
          </div>
          <div className="mini-db-row active">
            <span className="mini-db-name">{OWNER.name}</span>
            <span className="font-mono">{currentAge()}</span>
          </div>
        </div>
        <p className="font-mono mini-path">databases/demo.db/users.tbl</p>
      </div>
    </MiniWindow>
  );
}

export function CrownSyncPreview() {
  const [seen, setSeen] = useState([]);
  const items = [
    { id: 'call', Icon: PhoneCall, name: 'Incoming call' },
    { id: 'msg', Icon: MessageSquare, name: 'New message' },
  ];

  return (
    <MiniWindow title="Laptop" meta="From your phone">
      <div className="mini-sync-list" onClick={(e) => e.stopPropagation()}>
        {items.map(({ id, Icon, name }) => (
          <button
            key={id}
            type="button"
            className={`mini-sync-item ${seen.includes(id) ? '' : 'pinged'}`}
            onClick={() =>
              setSeen((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
            }
          >
            <Icon size={18} strokeWidth={1.5} />
            <span className="mini-sync-meta">
              <span className="mini-sync-name">{name}</span>
              <span className="mini-sync-status">
                {seen.includes(id) ? 'Seen' : 'New, select to mark seen'}
              </span>
            </span>
            {!seen.includes(id) && <span className="status-dot" />}
          </button>
        ))}
      </div>
    </MiniWindow>
  );
}

export function CrownNutritionsPreview() {
  const [done, setDone] = useState(['walk']);
  const routines = [
    { id: 'walk', name: 'Morning walk', time: '07:00' },
    { id: 'breakfast', name: 'Breakfast', time: '09:00' },
    { id: 'lunch', name: 'Lunch', time: '13:30' },
  ];

  return (
    <MiniWindow title="Today's routine" meta={`${done.length} of 3`}>
      <div className="mini-routine" onClick={(e) => e.stopPropagation()}>
        {routines.map((r) => {
          const on = done.includes(r.id);
          return (
            <button
              key={r.id}
              type="button"
              className={on ? 'is-done' : ''}
              aria-pressed={on}
              onClick={() =>
                setDone((prev) => (on ? prev.filter((x) => x !== r.id) : [...prev, r.id]))
              }
            >
              <span className="mini-box">{on && <Check size={12} strokeWidth={2.5} />}</span>
              <span>{r.name}</span>
              <Bell size={14} strokeWidth={1.5} />
              <span className="font-mono">{r.time}</span>
            </button>
          );
        })}
      </div>
    </MiniWindow>
  );
}

export function CrownKitPreview() {
  const [index, setIndex] = useState(0);
  const template = KIT_TEMPLATES[index];

  return (
    <MiniWindow title="Terminal" meta={template.level}>
      <button
        type="button"
        className="mini-kit"
        onClick={(e) => {
          e.stopPropagation();
          setIndex((i) => (i + 1) % KIT_TEMPLATES.length);
        }}
        title="Show the next template"
      >
        <span className="font-mono">$ npx crownkit-cli create my-app</span>
        <strong>{template.name}</strong>
        <span>{template.about}</span>
      </button>
    </MiniWindow>
  );
}

export function CrownBoardPreview() {
  const nodes = ['Payment API', 'Retry queue', 'Ledger DB'];
  const [active, setActive] = useState(0);

  return (
    <MiniWindow title="Architecture" meta="Sample">
      <div className="mini-flow" onClick={(e) => e.stopPropagation()}>
        {nodes.map((n, i) => (
          <button
            key={n}
            type="button"
            className={active === i ? 'active' : ''}
            onClick={() => setActive(i)}
          >
            {n}
          </button>
        ))}
      </div>
    </MiniWindow>
  );
}

export function CrownLedgerPreview() {
  const presets = [
    { id: 'coffee', label: 'Coffee', amount: 240 },
    { id: 'groceries', label: 'Groceries', amount: 680 },
    { id: 'metro', label: 'Metro', amount: 180 },
  ];
  const [added, setAdded] = useState(['coffee']);
  const base = 14200;
  const cap = 25000;
  const extra = presets.reduce((sum, p) => sum + (added.includes(p.id) ? p.amount : 0), 0);
  const spent = base + extra;
  const pct = Math.min(100, Math.round((spent / cap) * 100));

  return (
    <MiniWindow title="Monthly budget" meta={`${pct}% used`}>
      <div className="mini-spend" onClick={(e) => e.stopPropagation()}>
        <div className="mini-spend-top">
          <strong className="font-mono">₹{spent.toLocaleString('en-IN')}</strong>
          <span className="font-mono">of ₹{cap.toLocaleString('en-IN')}</span>
        </div>
        <div className="mini-spend-bar">
          <span className="mini-spend-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="mini-spend-chips">
          {presets.map((p) => {
            const on = added.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                className={on ? 'is-on' : ''}
                aria-pressed={on}
                onClick={() =>
                  setAdded((prev) => (on ? prev.filter((x) => x !== p.id) : [...prev, p.id]))
                }
              >
                <Plus size={11} strokeWidth={2} />
                <span>{p.label}</span>
                <b className="font-mono">₹{p.amount}</b>
              </button>
            );
          })}
        </div>
      </div>
    </MiniWindow>
  );
}

export function ProductPreview({ id }) {
  switch (id) {
    case 'crown-db':
      return <CrownDbPreview />;
    case 'crown-sync':
      return <CrownSyncPreview />;
    case 'crown-nutritions':
      return <CrownNutritionsPreview />;
    case 'crown-kit':
      return <CrownKitPreview />;
    case 'crown-board':
      return <CrownBoardPreview />;
    case 'crown-ledger':
      return <CrownLedgerPreview />;
    default:
      return null;
  }
}
