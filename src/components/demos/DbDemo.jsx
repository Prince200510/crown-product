import React from 'react';
import { motion } from 'framer-motion';
import { Folder, File } from 'lucide-react';
import { DemoBlock, Typed, useTimeline } from './shared';
import { OWNER, currentAge, ownerInsert } from '../../data/profile';

const SCRIPT = [
  ['REGISTER admin admin;', 'LOGIN admin admin;'],
  ['CREATE DATABASE demo;', 'USE demo;'],
  ['CREATE TABLE users (name VARCHAR(50), age INT);'],
  [ownerInsert()],
  ['SELECT * FROM users;'],
];

const FILES = [
  { from: 0, depth: 0, dir: true, name: 'data/' },
  { from: 0, depth: 1, name: 'users.sys' },
  { from: 1, depth: 0, dir: true, name: 'databases/' },
  { from: 1, depth: 1, dir: true, name: 'demo.db/' },
  { from: 2, depth: 2, name: 'users.tbl' },
];

export function DbDemo() {
  const timeline = useTimeline(SCRIPT.length, 2800);
  const { step } = timeline;

  const stats = [
    ['Users', 1],
    ['Databases', step >= 1 ? 1 : 0],
    ['Tables', step >= 2 ? 1 : 0],
    ['Rows', step >= 3 ? 1 : 0],
  ];

  return (
    <DemoBlock
      id="crown-db"
      name="Crown DB"
      title="A SQL session, and the files it writes"
      text="A small C++17 file-based database with a login-protected terminal and a C++ wrapper library. Databases are folders and tables are binary .tbl files."
      links={[
        { href: 'https://crown-db.vercel.app/docs/overview', label: 'Docs' },
        { href: 'https://crown-db.vercel.app/#download', label: 'Download' },
      ]}
      steps={['Sign in', 'Create database', 'Create table', 'Insert a row', 'Query']}
      timeline={timeline}
      note="A browser walkthrough based on the documented session. CrownDB supports a SQL subset and is not MySQL compatible."
    >
      <div className="db-demo">
        <div className="db-screen font-mono">
          {SCRIPT.map((commands, s) =>
            commands.map((cmd, i) => (
              // commands still to come are shown faintly
              <div key={cmd} className={`db-line ${s > step ? 'is-pending' : ''}`}>
                <span className="db-prompt">crownDB&gt; </span>
                {s > step ? cmd : <Typed text={cmd} active={s === step} delay={i * 700} />}
              </div>
            ))
          )}
          {step === 4 && (
            <motion.table
              className="db-result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
            >
              <thead>
                <tr>
                  <th>name</th>
                  <th>age</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{OWNER.name}</td>
                  <td>{currentAge()}</td>
                </tr>
              </tbody>
            </motion.table>
          )}

          <p className="db-status">
            <span>user {step >= 0 ? 'admin' : 'none'}</span>
            <span>database {step >= 1 ? 'demo' : 'none'}</span>
            <span>table {step >= 2 ? 'users' : 'none'}</span>
          </p>
        </div>

        <div className="db-files">
          <p className="demo-label">On disk</p>
          <ul className="font-mono">
            {FILES.map((f) => (
              <li
                key={f.name}
                style={{ paddingLeft: f.depth * 20 + 8 }}
                className={[
                  step < f.from ? 'is-pending' : '',
                  f.name === 'users.tbl' && step === 3 ? 'is-writing' : '',
                ].join(' ')}
              >
                {f.dir ? <Folder size={16} strokeWidth={1.5} /> : <File size={16} strokeWidth={1.5} />}
                {f.name}
                {f.name === 'users.tbl' && step >= 3 && <em>1 row</em>}
              </li>
            ))}
          </ul>

          <dl className="db-stats">
            {stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </DemoBlock>
  );
}
