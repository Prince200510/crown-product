import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { DemoBlock, CountUp, useTimeline, EASE } from './shared';
import { ScrollRail } from '../effects/ScrollRail';

const W = 960;
const H = 440;

/* Each node: position, size, tone, title and rows */
const DIAGRAMS = {
  architecture: {
    label: 'Architecture',
    nodes: [
      { id: 'api', x: 64, y: 56, w: 200, tone: 'violet', title: 'Payment API', rows: ['REST / gRPC'] },
      { id: 'queue', x: 380, y: 56, w: 200, tone: 'gold', title: 'Retry queue', rows: ['Backoff + DLQ'] },
      { id: 'ledger', x: 696, y: 56, w: 200, tone: 'green', title: 'Ledger DB', rows: ['PostgreSQL'] },
      { id: 'code', x: 160, y: 248, w: 280, tone: 'plain', title: 'query.sql', rows: ['SELECT id, total', 'FROM orders WHERE paid;'], from: 2 },
      { id: 'sheet', x: 560, y: 224, w: 280, tone: 'gold', title: 'Q4 revenue sheet', rows: [], from: 3 },
    ],
    edges: [
      ['api', 'queue'],
      ['queue', 'ledger'],
    ],
  },
  er: {
    label: 'ER schema',
    nodes: [
      { id: 'cust', x: 64, y: 136, w: 224, tone: 'violet', title: 'customers', rows: ['id  PK', 'name', 'email'] },
      { id: 'ord', x: 368, y: 136, w: 224, tone: 'gold', title: 'orders', rows: ['id  PK', 'customer_id  FK', 'total'] },
      { id: 'pay', x: 672, y: 136, w: 224, tone: 'green', title: 'payments', rows: ['id  PK', 'order_id  FK', 'paid_at'] },
    ],
    edges: [
      ['cust', 'ord'],
      ['ord', 'pay'],
    ],
  },
  tree: {
    label: 'DSA tree',
    nodes: [
      { id: 'n50', x: 440, y: 48, w: 80, tone: 'gold', title: '50', rows: [] },
      { id: 'n30', x: 216, y: 176, w: 80, tone: 'violet', title: '30', rows: [] },
      { id: 'n70', x: 664, y: 176, w: 80, tone: 'violet', title: '70', rows: [] },
      { id: 'n20', x: 104, y: 304, w: 80, tone: 'green', title: '20', rows: [] },
      { id: 'n40', x: 328, y: 304, w: 80, tone: 'green', title: '40', rows: [] },
      { id: 'n60', x: 552, y: 304, w: 80, tone: 'green', title: '60', rows: [] },
      { id: 'n80', x: 776, y: 304, w: 80, tone: 'green', title: '80', rows: [] },
    ],
    edges: [
      ['n50', 'n30'],
      ['n50', 'n70'],
      ['n30', 'n20'],
      ['n30', 'n40'],
      ['n70', 'n60'],
      ['n70', 'n80'],
    ],
  },
  uml: {
    label: 'UML classes',
    nodes: [
      { id: 'svc', x: 352, y: 40, w: 256, tone: 'violet', title: 'PaymentService', rows: ['- queue: RetryQueue', '+ charge(order)'] },
      { id: 'rq', x: 112, y: 264, w: 256, tone: 'gold', title: 'RetryQueue', rows: ['- attempts: int', '+ push(job)'] },
      { id: 'led', x: 592, y: 264, w: 256, tone: 'green', title: 'Ledger', rows: ['- entries: Entry[]', '+ record(entry)'] },
    ],
    edges: [
      ['svc', 'rq'],
      ['svc', 'led'],
    ],
  },
};

const SHEET = [
  ['Enterprise', 64000],
  ['Team', 52400],
  ['Starter', 32520],
];

const SHEET_TOTAL = SHEET.reduce((sum, [, v]) => sum + v, 0);
const money = (n) => `$${Math.round(n).toLocaleString('en-US')}`;

function nodeHeight(node) {
  if (node.id === 'sheet') return 168;
  return node.rows.length ? 48 + node.rows.length * 22 : 56;
}

function edgePath(a, b) {
  const ah = nodeHeight(a);
  const bh = nodeHeight(b);
  const dy = b.y + bh / 2 - (a.y + ah / 2);
  if (Math.abs(dy) < 64) {
    const forward = b.x > a.x;
    const x1 = forward ? a.x + a.w : a.x;
    const x2 = forward ? b.x : b.x + b.w;
    const mid = (x1 + x2) / 2;
    return `M${x1},${a.y + ah / 2} C${mid},${a.y + ah / 2} ${mid},${b.y + bh / 2} ${x2},${b.y + bh / 2}`;
  }
  const down = dy > 0;
  const y1 = down ? a.y + ah : a.y;
  const y2 = down ? b.y : b.y + bh;
  const mid = (y1 + y2) / 2;
  return `M${a.x + a.w / 2},${y1} C${a.x + a.w / 2},${mid} ${b.x + b.w / 2},${mid} ${b.x + b.w / 2},${y2}`;
}

export function BoardDemo() {
  const timeline = useTimeline(5, 2000);
  const { step } = timeline;
  const [tab, setTab] = useState('architecture');
  const [offsets, setOffsets] = useState({});
  const svg = useRef(null);
  const drag = useRef(null);
  const scroller = useRef(null);

  // on narrow screens, follow the block that the current step adds
  useEffect(() => {
    const el = scroller.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const spare = el.scrollWidth - el.clientWidth;
    const share = tab === 'architecture' ? [0, 0.5, 0.2, 1, 1][step] : 0.5;
    el.scrollTo({ left: spare * share, behavior: 'smooth' });
  }, [step, tab]);

  const isArch = tab === 'architecture';
  const diagram = DIAGRAMS[tab];
  const nodes = diagram.nodes
    .filter((n) => !isArch || step >= (n.from || 0))
    .map((n) => {
      const o = offsets[`${tab}:${n.id}`];
      return o ? { ...n, x: o.x, y: o.y } : n;
    });
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const showEdges = !isArch || step >= 1;

  const toSvg = (e) => {
    const rect = svg.current.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
    };
  };

  const place = (node, x, y) => {
    setOffsets((prev) => ({
      ...prev,
      [`${tab}:${node.id}`]: {
        x: Math.max(8, Math.min(W - node.w - 8, x)),
        y: Math.max(8, Math.min(H - nodeHeight(node) - 8, y)),
      },
    }));
  };

  const startDrag = (e, node) => {
    const p = toSvg(e);
    drag.current = { node, dx: p.x - node.x, dy: p.y - node.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onMove = (e) => {
    if (!drag.current) return;
    const p = toSvg(e);
    place(drag.current.node, p.x - drag.current.dx, p.y - drag.current.dy);
  };

  const onKey = (e, node) => {
    const move = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key];
    if (!move) return;
    e.preventDefault();
    place(node, node.x + move[0], node.y + move[1]);
  };

  return (
    <DemoBlock
      id="crown-board"
      name="Crown Board"
      title="A canvas for system design"
      text="An infinite, multi-page canvas for architecture blueprints, database schemas, DSA trees, UML, live code cards and tables with formulas. Private and cloud synced."
      links={[{ href: 'https://board0.vercel.app/', label: 'Open Crown Board' }]}
      steps={['Place blocks', 'Connect', 'Add code', 'Add a table', 'Sum it']}
      timeline={timeline}
      note="A browser illustration with sample diagrams. Drag any block, or focus it and use the arrow keys."
    >
      <div className="board-demo">
        <div className="board-bar">
          <div className="board-tabs" role="tablist" aria-label="Diagram type">
            {Object.entries(DIAGRAMS).map(([key, d]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                className={tab === key ? 'mark' : ''}
                onClick={() => {
                  setTab(key);
                  if (key !== 'architecture') timeline.goTo(timeline.step);
                }}
              >
                {d.label}
              </button>
            ))}
          </div>
          <span className="board-hint">Drag or swipe to see the whole canvas</span>
          {Object.keys(offsets).length > 0 && (
            <button type="button" className="board-reset" onClick={() => setOffsets({})}>
              Reset layout
            </button>
          )}
        </div>

        <ScrollRail scrollerRef={scroller} label="Scroll the canvas sideways" controlsId="board-view">
          <svg
            ref={svg}
            viewBox={`0 0 ${W} ${H}`}
            className="board-canvas"
            onPointerMove={onMove}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
          >
            <defs>
              <marker id="board-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M0,0 L8,4 L0,8 z" fill="#8b93a7" />
              </marker>
            </defs>

            {showEdges &&
              diagram.edges.map(([from, to]) =>
                byId[from] && byId[to] ? (
                  <motion.path
                    key={`${tab}-${from}-${to}`}
                    d={edgePath(byId[from], byId[to])}
                    fill="none"
                    stroke="#8b93a7"
                    strokeWidth="1.5"
                    markerEnd="url(#board-arrow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
                  />
                ) : null
              )}

            {nodes.map((n, i) => (
              <g
                key={`${tab}-${n.id}`}
                transform={`translate(${n.x} ${n.y})`}
                className={`board-node tone-${n.tone}`}
                tabIndex={0}
                role="button"
                aria-label={`${n.title} block, use arrow keys to move`}
                onPointerDown={(e) => startDrag(e, n)}
                onKeyDown={(e) => onKey(e, n)}
              >
                <motion.g
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: i * 0.06 }}
                >
                  <rect width={n.w} height={nodeHeight(n)} rx="12" />
                  <text x={tab === 'tree' ? n.w / 2 : 16} y={tab === 'tree' ? 34 : 28} textAnchor={tab === 'tree' ? 'middle' : 'start'} className="board-node-title">
                    {n.title}
                  </text>
                  {n.rows.map((row, r) => (
                    <text key={row} x="16" y={54 + r * 22} className="board-node-row">
                      {row}
                    </text>
                  ))}
                  {n.id === 'sheet' && (
                    <>
                      {SHEET.map(([label, value], r) => (
                        <g key={label} className="board-node-row">
                          <text x="16" y={58 + r * 24}>
                            {label}
                          </text>
                          <text x={n.w - 16} y={58 + r * 24} textAnchor="end">
                            {money(value)}
                          </text>
                        </g>
                      ))}
                      <line x1="16" x2={n.w - 16} y1="124" y2="124" className="board-rule" />
                      <text x="16" y="149" className="board-node-row">
                        =SUM(B2:B4)
                      </text>
                      <text x={n.w - 16} y="149" textAnchor="end" className="board-total">
                        {step >= 4 ? <CountUp value={SHEET_TOTAL} format={money} /> : '…'}
                      </text>
                    </>
                  )}
                </motion.g>
              </g>
            ))}
          </svg>
        </ScrollRail>
      </div>
    </DemoBlock>
  );
}
