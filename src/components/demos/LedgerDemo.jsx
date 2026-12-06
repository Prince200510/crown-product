import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  TrainFront,
  UtensilsCrossed,
  Landmark,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { DemoBlock, CountUp, useTimeline, EASE } from './shared';

/* Sample data illustrating CrownLedger's live modules */
const EXPENSES = [
  {
    id: 'groceries',
    name: 'Fresh Groceries',
    category: 'Food & Essentials',
    channel: 'UPI',
    amount: 1250,
    icon: ShoppingBag,
  },
  {
    id: 'dining',
    name: 'Evening Cafe',
    category: 'Dining',
    channel: 'Card',
    amount: 640,
    icon: UtensilsCrossed,
  },
  {
    id: 'commute',
    name: 'Metro & Fuel',
    category: 'Transport',
    channel: 'UPI',
    amount: 420,
    icon: TrainFront,
  },
];

const BASE_SPENT = 16400;
const MONTHLY_CAP = 25000;
const MONTHLY_INCOME = 45000;

/* 7 rows x 12 weeks intensity values (0..4) for the 84-day heatmap */
const HEATMAP = [
  1, 2, 0, 3, 1, 2, 4, 2, 1, 3, 2, 1,
  0, 1, 2, 1, 3, 2, 1, 0, 2, 4, 1, 2,
  2, 3, 1, 2, 4, 1, 0, 3, 2, 1, 3, 2,
  1, 0, 2, 4, 2, 1, 3, 2, 1, 2, 0, 3,
  3, 2, 1, 0, 2, 3, 2, 1, 4, 2, 1, 2,
  2, 4, 3, 2, 1, 2, 4, 3, 2, 1, 3, 4,
  1, 2, 1, 3, 2, 0, 1, 2, 3, 2, 1, 3,
];

const CATEGORIES = [
  { label: 'Food & Essentials', amount: 7450, color: '#22d3ee' },
  { label: 'Bills & Utilities', amount: 4600, color: '#8b5cf6' },
  { label: 'Transport', amount: 2550, color: '#34d399' },
  { label: 'Dining & Leisure', amount: 1800, color: '#ffb020' },
];

const FD_VAULT = [
  { bank: 'HDFC Bank FD', principal: 50000, rate: '7.25% p.a.', maturity: 53725, tenure: '12 mo' },
  { bank: 'SBI Savings Goal', principal: 35000, rate: '6.80% p.a.', maturity: 37452, tenure: '12 mo' },
];

const formatInr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export function LedgerDemo() {
  const timeline = useTimeline(5, 2400);
  const { step } = timeline;
  const [picked, setPicked] = useState(EXPENSES[0]);

  const logged = step >= 1;
  const totalSpent = BASE_SPENT + (logged ? picked.amount : 0);
  const remaining = Math.max(0, MONTHLY_CAP - totalSpent);
  const burnPct = Math.min(100, Math.round((totalSpent / MONTHLY_CAP) * 100));
  const retentionPct = Math.max(0, Math.round(((MONTHLY_INCOME - totalSpent) / MONTHLY_INCOME) * 100));

  const catTotals = CATEGORIES.map((c) => {
    const extra =
      logged &&
      ((picked.id === 'groceries' && c.label === 'Food & Essentials') ||
        (picked.id === 'dining' && c.label === 'Dining & Leisure') ||
        (picked.id === 'commute' && c.label === 'Transport'))
        ? picked.amount
        : 0;
    return { ...c, value: c.amount + extra };
  });
  const catSum = catTotals.reduce((acc, c) => acc + c.value, 0);

  return (
    <DemoBlock
      id="crown-ledger"
      name="CrownLedger"
      title="Track daily spend, heatmaps and FD maturity"
      text="A personal expense and savings web app powered by Firebase Realtime Database. Monitor monthly budget caps, inspect your 84-day spending heatmap, and project bank-wise Fixed Deposit maturity."
      links={[{ href: 'https://spendp.vercel.app/', label: 'Open CrownLedger' }]}
      steps={['Log spend', 'Budget cap', '84-day heatmap', 'Category mix', 'FD maturity']}
      timeline={timeline}
      note="Interactive illustration of CrownLedger modules using sample INR figures. Open CrownLedger for your live login-protected vault."
    >
      <div className="spend-demo">
        {/* Column 1: Quick log + Budget cap */}
        <div className="spend-col">
          <div className="spend-panel">
            <p className="demo-label">Log a sample transaction</p>
            {EXPENSES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`spend-pick ${picked.id === item.id ? 'is-on' : ''}`}
                aria-pressed={picked.id === item.id}
                onClick={() => {
                  setPicked(item);
                  timeline.goTo(1);
                }}
              >
                <span className="spend-pick-icon">
                  <item.icon size={17} strokeWidth={1.5} />
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <small>
                    {item.category} · {item.channel}
                  </small>
                </span>
                <b className="font-mono">-{formatInr(item.amount)}</b>
              </button>
            ))}
          </div>

          <div className={`spend-panel is-grow ${step === 1 ? 'is-focus' : ''}`}>
            <p className="demo-label">Monthly budget cap</p>
            <div className="spend-cap-head">
              <div>
                <small>Spent this month</small>
                <strong className="font-mono">
                  <CountUp value={totalSpent} format={formatInr} />
                </strong>
              </div>
              <div style={{ textAlign: 'right' }}>
                <small>Remaining</small>
                <strong className="font-mono spend-accent">
                  <CountUp value={remaining} format={formatInr} />
                </strong>
              </div>
            </div>

            <div className="spend-meter-track">
              <motion.span
                className="spend-meter-fill"
                initial={false}
                animate={{ scaleX: burnPct / 100 }}
                transition={{ duration: 0.7, ease: EASE }}
              />
            </div>

            <dl className="spend-kpis">
              <div>
                <dt>Burn ratio</dt>
                <dd className="font-mono">
                  <CountUp value={burnPct} format={(n) => `${Math.round(n)}%`} />
                </dd>
              </div>
              <div>
                <dt>Retention</dt>
                <dd className="font-mono">
                  <CountUp value={retentionPct} format={(n) => `${Math.round(n)}%`} />
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Column 2: 12-week spending heatmap + Category mix */}
        <div className="spend-col">
          <div className={`spend-panel ${step === 2 ? 'is-focus' : ''}`}>
            <div className="spend-panel-row">
              <p className="demo-label">12-Week spending heatmap</p>
              <span className="quiet-meta font-mono">84 days</span>
            </div>
            <div className="spend-heatmap" aria-hidden="true">
              {HEATMAP.map((lvl, idx) => (
                <span
                  key={idx}
                  className={`hm-cell lvl-${step >= 2 ? lvl : Math.max(0, lvl - 2)} ${
                    idx === HEATMAP.length - 1 && logged ? 'is-today' : ''
                  }`}
                />
              ))}
            </div>
            <div className="spend-hm-legend">
              <span>Less</span>
              <i className="hm-cell lvl-0" />
              <i className="hm-cell lvl-1" />
              <i className="hm-cell lvl-2" />
              <i className="hm-cell lvl-3" />
              <i className="hm-cell lvl-4" />
              <span>More</span>
            </div>
          </div>

          <div className={`spend-panel is-grow ${step === 3 ? 'is-focus' : ''}`}>
            <p className="demo-label">Category mix</p>
            <ul className="spend-cats">
              {catTotals.map((cat) => {
                const share = Math.round((cat.value / catSum) * 100);
                return (
                  <li key={cat.label}>
                    <div className="spend-cat-head">
                      <span>
                        <i style={{ background: cat.color }} />
                        {cat.label}
                      </span>
                      <b className="font-mono">
                        <CountUp value={cat.value} format={formatInr} />
                      </b>
                    </div>
                    <span className="spend-cat-track">
                      <motion.span
                        className="spend-cat-fill"
                        style={{ background: cat.color }}
                        initial={false}
                        animate={{ scaleX: step >= 3 ? share / 100 : (share / 100) * 0.65 }}
                        transition={{ duration: 0.7, ease: EASE }}
                      />
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Column 3: Bank-wise FD & Savings maturity */}
        <div className="spend-col">
          <div className={`spend-panel is-grow ${step === 4 ? 'is-focus' : ''}`}>
            <div className="spend-panel-row">
              <p className="demo-label">Bank-wise FD &amp; savings</p>
              <span className="spend-pill font-mono">Compounding</span>
            </div>

            <div className="spend-fd-list">
              {FD_VAULT.map((fd) => (
                <div key={fd.bank} className="spend-fd-card">
                  <div className="spend-fd-head">
                    <span className="spend-fd-icon">
                      <Landmark size={16} strokeWidth={1.5} />
                    </span>
                    <div>
                      <strong>{fd.bank}</strong>
                      <small>
                        {fd.rate} · {fd.tenure}
                      </small>
                    </div>
                  </div>
                  <div className="spend-fd-nums font-mono">
                    <span>
                      <small>Deposited</small>
                      {formatInr(fd.principal)}
                    </span>
                    <span>
                      <small>Projected maturity</small>
                      <b className="spend-accent">
                        <CountUp value={step >= 4 ? fd.maturity : fd.principal} format={formatInr} />
                      </b>
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="spend-sync-badge">
              <ShieldCheck size={16} strokeWidth={1.5} />
              <span>
                <strong>Firebase Realtime DB</strong>
                <small>Login-protected independent vault</small>
              </span>
              <TrendingUp size={15} strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </div>
    </DemoBlock>
  );
}
