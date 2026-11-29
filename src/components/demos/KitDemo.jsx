import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Folder, Copy, Check } from 'lucide-react';
import { DemoBlock, Typed, useTimeline, EASE } from './shared';
import { KIT_TEMPLATES, KIT_CHAINS, KIT_COMMANDS } from '../../data/products';

const OUTPUTS = [
  ['contracts', 'Smart contracts'],
  ['frontend', 'React frontend'],
  ['test', 'Test suites'],
  ['scripts', 'Deployment scripts'],
];

export function KitDemo() {
  const timeline = useTimeline(5, 2200);
  const { step } = timeline;
  const [template, setTemplate] = useState(KIT_TEMPLATES[0]);
  const [chain, setChain] = useState(KIT_CHAINS[0]);
  const [command, setCommand] = useState(KIT_COMMANDS[0]);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(command.usage).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <DemoBlock
      id="crown-kit"
      name="Crown Kit"
      title="Scaffold a Web3 app from the terminal"
      text="An open-source command-line tool that creates Web3 apps with smart contracts, a React frontend, tests and deployment scripts. MIT licensed."
      links={[
        { href: 'https://crown-kit.vercel.app/', label: 'Crown Kit site' },
        { href: 'https://www.npmjs.com/package/crownkit-cli', label: 'npm package' },
      ]}
      steps={['Create', 'Template', 'Chain', 'Project files', 'Compile and test']}
      timeline={timeline}
      note="The terminal run and folder names are illustrative, not captured output."
    >
      <div className="kit-demo">
        <div className="kit-pickers">
          <div>
            <p className="demo-label">Template</p>
            <div className="chip-row">
              {KIT_TEMPLATES.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  className={`chip ${template.name === t.name ? 'is-on' : ''}`}
                  aria-pressed={template.name === t.name}
                  onClick={() => {
                    setTemplate(t);
                    timeline.goTo(Math.max(step, 1));
                  }}
                >
                  {t.name}
                </button>
              ))}
            </div>
            <p className="kit-about">
              {template.level}: {template.about}
            </p>
          </div>
          <div>
            <p className="demo-label">Chain</p>
            <div className="chip-row">
              {KIT_CHAINS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${chain === c ? 'is-on' : ''}`}
                  aria-pressed={chain === c}
                  onClick={() => {
                    setChain(c);
                    timeline.goTo(Math.max(step, 2));
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="kit-run">
          <div className="kit-terminal font-mono">
            <div>
              <span className="kit-prompt">$ </span>
              <Typed text="npx crownkit-cli create my-app" active={step === 0} />
            </div>
            {step >= 1 && (
              <div>
                <span className="kit-key">template </span>
                <Typed text={template.name} active={step === 1} />
              </div>
            )}
            {step >= 2 && (
              <div>
                <span className="kit-key">chain </span>
                <Typed text={chain} active={step === 2} />
              </div>
            )}
            {step >= 4 &&
              ['crownkit compile', 'crownkit test', 'crownkit deploy'].map((cmd, i) => (
                <div key={cmd}>
                  <span className="kit-prompt">$ </span>
                  <Typed text={cmd} active delay={i * 600} />
                </div>
              ))}
          </div>
          <div className="kit-files">
            <p className="font-mono">my-app/</p>
            <ul>
              {OUTPUTS.map(([dir, label], i) => (
                <motion.li
                  key={dir}
                  initial={false}
                  animate={{ opacity: step >= 3 ? 1 : 0.24, x: step >= 3 ? 0 : -8 }}
                  transition={{ duration: 0.4, ease: EASE, delay: step === 3 ? i * 0.18 : 0 }}
                >
                  <Folder size={16} strokeWidth={1.5} />
                  <span className="font-mono">{dir}/</span>
                  <span>{label}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="kit-commands">
          <p className="demo-label">All 8 commands</p>
          <div className="chip-row">
            {KIT_COMMANDS.map((c) => (
              <button
                key={c.name}
                type="button"
                className={`chip font-mono ${command.name === c.name ? 'is-on' : ''}`}
                aria-pressed={command.name === c.name}
                onClick={() => setCommand(c)}
              >
                {c.name}
              </button>
            ))}
          </div>
          <div className="kit-command-detail">
            <div>
              <p>{command.about}</p>
              <code className="font-mono">$ {command.usage}</code>
            </div>
            <button type="button" className="chip" onClick={copy}>
              {copied ? <Check size={14} strokeWidth={1.5} /> : <Copy size={14} strokeWidth={1.5} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </DemoBlock>
  );
}
