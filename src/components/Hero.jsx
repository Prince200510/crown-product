import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  PhoneCall,
  ArrowLeftRight,
  X,
  Bell,
  MessageSquare,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { SUITE_STATS } from '../data/products';
import { OWNER, currentAge, ownerInsert } from '../data/profile';
import { AnimatedTitle, OrbitIcons, RotatingRole } from './effects/Effects';

const kw = (k, rest) => ({
  cmd: k + rest,
  parts: [
    { cls: 'tok-kw', t: k },
    { cls: 'tok-id', t: rest },
  ],
});

const INTRO_LINES = [
  kw('REGISTER ', 'admin admin;'),
  kw('LOGIN ', 'admin admin;'),
  kw('CREATE DATABASE ', 'demo;'),
  kw('USE ', 'demo;'),
  kw('CREATE TABLE ', 'users (name VARCHAR(50), age INT);'),
  kw('INSERT INTO ', ownerInsert().replace('INSERT INTO ', '')),
];

const INITIAL_USERS = [{ name: OWNER.name, age: currentAge() }];

const QUICK = [
  'SELECT * FROM users;',
  "INSERT INTO users VALUES ('Guest', 26);",
  'SELECT COUNT(*) FROM users;',
  'HELP',
];

const SYNC_EVENTS = [
  { id: 'call', title: 'Incoming call', subtitle: 'From your Android phone', icon: PhoneCall },
  { id: 'msg', title: 'New message', subtitle: 'From your Android phone', icon: MessageSquare },
  { id: 'app', title: 'App notification', subtitle: 'From your Android phone', icon: Bell },
];

export function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [extraOutput, setExtraOutput] = useState([]);
  const [cmdInput, setCmdInput] = useState('');
  const [syncIndex, setSyncIndex] = useState(0);
  const [syncDismissed, setSyncDismissed] = useState(false);
  const terminalRef = useRef(null);

  useEffect(() => {
    const timers = INTRO_LINES.map((_, i) => setTimeout(() => setVisibleLines(i + 1), 300 + i * 420));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const el = terminalRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [extraOutput]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    setVisibleLines(INTRO_LINES.length);
    const upper = cmd.toUpperCase();

    if (upper === 'CLEAR' || upper === 'CLS') {
      setExtraOutput([]);
      return;
    }

    const insert = cmd.match(/^INSERT INTO users VALUES\s*\(\s*'([^']{1,24})'\s*,\s*(\d{1,3})\s*\)\s*;?$/i);
    const bare = upper.replace(/;$/, '').replace(/\s+/g, ' ');
    let lines;

    if (bare === 'SELECT * FROM USERS') {
      const today = currentAge();
      lines = [
        'name | age',
        ...users.map((u) => `${u.name} | ${u.name === OWNER.name ? today : u.age}`),
      ];
    } else if (bare === 'SELECT COUNT(*) FROM USERS') {
      lines = ['COUNT(*)', `${users.length}`];
    } else if (insert) {
      setUsers((prev) => [...prev, { name: insert[1], age: Number(insert[2]) }]);
      lines = [`Row added to users (browser demo)`];
    } else if (bare === 'HELP') {
      lines = ["This demo runs: SELECT * FROM users; SELECT COUNT(*) FROM users; INSERT INTO users VALUES ('name', 20); CLEAR"];
    } else {
      lines = ['Not part of this browser demo. Type HELP to see what is'];
    }

    setExtraOutput((prev) => [
      ...prev.slice(-6),
      { type: 'cmd', text: cmd },
      ...lines.map((text) => ({ type: 'out', text })),
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(cmdInput);
    setCmdInput('');
  };

  const currentSync = SYNC_EVENTS[syncIndex];
  const SyncIcon = currentSync.icon;

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <RotatingRole />
          <AnimatedTitle text="Six tools by one developer, from a C++ database to finance & Android apps" />

          <p className="hero-subtitle">
            Meet Crown: a database, a phone notification bridge, a nutrition app, a Web3
            command-line tool, a system design canvas and an expense tracker
          </p>

          <div className="hero-cta-row">
            <a href="#products" className="btn btn-lg btn-primary">
              Explore products
            </a>
            <a href="#studio" className="btn btn-lg btn-secondary">
              Watch the demos
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 32, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <OrbitIcons />
          <div className="hero-terminal">
            <div className="terminal-titlebar font-mono">
              <span className="terminal-name">
                <Terminal size={16} strokeWidth={1.5} />
                crownDB.exe
              </span>
              <span>Browser demo · C++17</span>
            </div>

            <div className="terminal-body">
              <div className="terminal-code font-mono" ref={terminalRef}>
                {INTRO_LINES.slice(0, visibleLines).map((line) => (
                  <div key={line.cmd} className="term-line">
                    <span className="term-prompt">crownDB&gt; </span>
                    {line.parts.map((p, idx) => (
                      <span key={idx} className={p.cls}>
                        {p.t}
                      </span>
                    ))}
                  </div>
                ))}

                {extraOutput.map((item, idx) => (
                  <div
                    key={`${item.text}-${idx}`}
                    className={item.type === 'cmd' ? 'term-line' : 'term-out-line'}
                  >
                    {item.type === 'cmd' ? (
                      <>
                        <span className="term-prompt">crownDB&gt; </span>
                        <span className="tok-kw">{item.text}</span>
                      </>
                    ) : (
                      <span>{item.text}</span>
                    )}
                  </div>
                ))}

                <form className="term-input-form" onSubmit={handleSubmit}>
                  <span className="term-prompt">crownDB&gt; </span>
                  <input
                    type="text"
                    className="term-live-input font-mono"
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    placeholder="Type SQL or HELP"
                    aria-label="Run a Crown DB SQL command"
                  />
                </form>
              </div>

              <div className="terminal-quickbar">
                {QUICK.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    className="quickbar-chip font-mono"
                    onClick={() => executeCommand(cmd)}
                  >
                    {cmd}
                  </button>
                ))}
                {extraOutput.length > 0 && (
                  <button
                    type="button"
                    className="quickbar-chip"
                    onClick={() => setExtraOutput([])}
                    title="Clear output"
                    aria-label="Clear output"
                  >
                    <RotateCcw size={14} strokeWidth={1.5} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {!syncDismissed ? (
            <div className="sync-note">
              <button
                type="button"
                className="sync-note-main"
                onClick={() => setSyncIndex((i) => (i + 1) % SYNC_EVENTS.length)}
                title="Show the next Crown Sync event"
              >
                <span className="product-icon" style={{ width: 40, height: 40 }}>
                  <SyncIcon size={18} strokeWidth={1.5} />
                </span>
                <span className="sync-note-text">
                  <span className="sync-note-title">{currentSync.title}</span>
                  <span className="sync-note-sub">Crown Sync · {currentSync.subtitle}</span>
                </span>
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSyncDismissed(true)}
                aria-label="Dismiss notification"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-secondary sync-restore"
              onClick={() => {
                setSyncDismissed(false);
                setSyncIndex((i) => (i + 1) % SYNC_EVENTS.length);
              }}
            >
              <ArrowLeftRight size={16} strokeWidth={1.5} />
              Show Crown Sync alert
            </button>
          )}
        </motion.div>
      </div>

      <div className="container hero-stats">
        {SUITE_STATS.map((stat) => (
          <div key={stat.label} className="hero-stat-item">
            <div className="hero-stat-value">
              {stat.value}
              {stat.suffix}
            </div>
            <div className="hero-stat-label">{stat.label}</div>
            <div className="hero-stat-detail">{stat.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
