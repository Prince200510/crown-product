import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhoneCall, MessageSquare, Check, Cloud, Bell, UserCheck } from 'lucide-react';
import { DemoBlock, useTimeline, EASE } from './shared';

const CALL = { id: 'call', icon: PhoneCall, title: 'Incoming call', body: 'Sample caller' };
const MESSAGE = { id: 'msg', icon: MessageSquare, title: 'New message', body: 'Sample: “Are you free at 6?”' };

const EARLIER = { id: 'app', icon: Bell, title: 'App notification', body: 'Sample: calendar event' };

const LOG = [
  'Same account on phone and laptop',
  'A call arrives on the phone',
  'Sent through Firebase Cloud Messaging',
  'The laptop shows the call',
  'A new message takes the same route',
];

function Notice({ item, delay = 0 }) {
  const Icon = item.icon;
  return (
    <motion.div
      layout="position"
      className="notice"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE, delay }}
    >
      <span className="notice-icon">
        <Icon size={16} strokeWidth={1.5} />
      </span>
      <span>
        <strong>{item.title}</strong>
        <span>{item.body}</span>
      </span>
    </motion.div>
  );
}

export function SyncDemo() {
  const timeline = useTimeline(5, 2200);
  const { step } = timeline;

  const onPhone = [step >= 4 && MESSAGE, step >= 1 && CALL, EARLIER].filter(Boolean);
  const onLaptop = [step >= 4 && MESSAGE, step >= 3 && CALL, EARLIER].filter(Boolean);
  const has = (item) => (onLaptop.includes(item) ? 1 : 0);
  const travelling = step === 2 || step === 4;

  return (
    <DemoBlock
      id="crown-sync"
      name="Crown Sync"
      title="Your phone rings, your laptop tells you"
      text="Sign in with the same account on your Android phone and laptop. Calls and notifications from the phone show up on the laptop, delivered with Firebase Cloud Messaging."
      links={[{ href: 'https://crown-sync-beryl.vercel.app/', label: 'Open Crown Sync' }]}
      steps={['Sign in on both', 'Phone rings', 'Relay', 'Laptop alert', 'Next notification']}
      timeline={timeline}
      note="An illustration with a sample caller, message and app notification."
    >
      <div className="sync-demo">
        <figure className="phone">
          <div className="phone-screen">
            <div className="device-bar">
              <span>Android app</span>
              <span className="signed">
                <Check size={12} strokeWidth={2} /> Signed in
              </span>
            </div>
            <div className="notice-stack">
              <AnimatePresence>
                {onPhone.map((n) => (
                  <Notice key={n.id} item={n} />
                ))}
              </AnimatePresence>
            </div>
            <p className="sync-account">
              <UserCheck size={14} strokeWidth={1.5} /> Same account as your laptop
            </p>
          </div>
          <figcaption>Your phone</figcaption>
        </figure>

        <div className="relay">
          <div className="relay-track">
            {travelling && (
              <motion.span
                key={step}
                className="relay-carrier"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: step === 4 ? 0.9 : 1.6, ease: EASE }}
              >
                <span className="relay-packet" />
              </motion.span>
            )}
          </div>
          <span className={`relay-node ${travelling ? 'is-active' : ''}`}>
            <Cloud size={18} strokeWidth={1.5} />
          </span>
          <p>
            Firebase Cloud
            <br />
            Messaging
          </p>
        </div>

        <figure className="laptop">
          <div className="laptop-screen">
            <div className="device-bar">
              <span>crown-sync-beryl.vercel.app</span>
              <span className="signed">
                <Check size={12} strokeWidth={2} /> Signed in
              </span>
            </div>
            <dl className="sync-tiles">
              {[
                ['Calls', has(CALL)],
                ['Messages', has(MESSAGE)],
                ['App alerts', has(EARLIER)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="notice-stack">
              <AnimatePresence>
                {onLaptop.map((n) => (
                  <Notice key={n.id} item={n} delay={n.id === 'msg' ? 0.8 : 0} />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="laptop-base" />
          <figcaption>Your laptop</figcaption>
        </figure>

        <ol className="sync-log">
          {LOG.map((text, i) => (
            <li key={text} className={`${i <= step ? 'is-done' : ''} ${i === step ? 'is-now' : ''}`}>
              {text}
            </li>
          ))}
        </ol>
      </div>
    </DemoBlock>
  );
}
