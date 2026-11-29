import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Check, Utensils, Banana, Egg } from 'lucide-react';
import { DemoBlock, Typed, CountUp, useTimeline, EASE } from './shared';

/* Sample values for illustration only */
const FOODS = [
  { name: 'Paneer, 100 g', kcal: 265, protein: 18, carbs: 4, fat: 20, icon: Utensils },
  { name: 'Banana, 1 medium', kcal: 105, protein: 1, carbs: 27, fat: 0, icon: Banana },
  { name: 'Boiled eggs, 2', kcal: 156, protein: 13, carbs: 1, fat: 11, icon: Egg },
];

const ROUTINES = [
  { time: '07:00', name: 'Morning walk' },
  { time: '09:00', name: 'Breakfast' },
  { time: '13:30', name: 'Lunch' },
];

const BEFORE = { kcal: 620, protein: 28, carbs: 82, fat: 18 };
const GOAL = { protein: 110, carbs: 240, fat: 70 };

/* calories per gram, used to show how the day's macros compare */
const SPLIT = [
  { key: 'protein', label: 'Protein', perGram: 4, color: '#34d399' },
  { key: 'carbs', label: 'Carbs', perGram: 4, color: '#f59e0b' },
  { key: 'fat', label: 'Fat', perGram: 9, color: '#8b5cf6' },
];

export function NutritionDemo() {
  const timeline = useTimeline(5, 2400);
  const { step } = timeline;
  const [food, setFood] = useState(FOODS[0]);

  const added = step >= 4;
  const total = (key) => BEFORE[key] + (added ? food[key] : 0);
  const done = step >= 1 ? 2 : 1;

  const energy = SPLIT.map((m) => total(m.key) * m.perGram);
  const energySum = energy.reduce((sum, v) => sum + v, 0);
  const slices = SPLIT.map((m, i) => ({
    ...m,
    share: (energy[i] / energySum) * 100,
    start: (energy.slice(0, i).reduce((sum, v) => sum + v, 0) / energySum) * 100,
  }));

  return (
    <DemoBlock
      id="crown-nutritions"
      name="Crown Nutritions"
      title="Routines, reminders and food estimates"
      text="An Android app that tracks your routines and macros, reminds you when a routine is due, and uses AI to predict a food's calories, protein, carbs and more."
      steps={['Routine', 'Reminder', 'Enter food', 'AI estimate', 'Track macros']}
      timeline={timeline}
      note="An illustration of the Android app, not a screenshot. All food values and goals are sample numbers, not real predictions."
    >
      <div className="nutri-demo">
        <div className="nutri-side">
          <div className="nutri-panel">
            <p className="demo-label">Try a sample food</p>
            {FOODS.map((f) => (
              <button
                key={f.name}
                type="button"
                className={`food-pick ${food.name === f.name ? 'is-on' : ''}`}
                aria-pressed={food.name === f.name}
                onClick={() => {
                  setFood(f);
                  timeline.goTo(3);
                }}
              >
                <span className="food-pick-icon">
                  <f.icon size={18} strokeWidth={1.5} />
                </span>
                <span>
                  <strong>{f.name}</strong>
                  <small>
                    Protein {f.protein} g · Carbs {f.carbs} g · Fat {f.fat} g
                  </small>
                </span>
                <b>{f.kcal} kcal</b>
              </button>
            ))}
          </div>

          <div className="nutri-panel is-grow">
            <p className="demo-label">Routine reminders</p>
            <ul className="reminder-list">
              {ROUTINES.map((item, i) => {
                const state = i < done ? 'Done' : i === done ? 'Next' : 'Later';
                return (
                  <li key={item.name} className={`is-${state.toLowerCase()}`}>
                    <Bell size={16} strokeWidth={1.5} />
                    <span>
                      {item.name} at {item.time}
                    </span>
                    <em>{state}</em>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="phone nutri-phone">
          <div className="phone-screen">
            <div className="device-bar">
              <span>Crown Nutritions</span>
              <span>Today</span>
            </div>

            <AnimatePresence>
              {step === 1 && (
                <motion.div
                  className="reminder"
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <Bell size={16} strokeWidth={1.5} />
                  <span>
                    <strong>Lunch at 13:30</strong>
                    Routine reminder
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <ul className="routine">
              {ROUTINES.map((r, i) => (
                <li key={r.name} className={i < done ? 'is-done' : ''}>
                  <span className="routine-box">
                    {i < done && <Check size={12} strokeWidth={2.5} />}
                  </span>
                  <span>{r.name}</span>
                  <span className="font-mono">{r.time}</span>
                </li>
              ))}
            </ul>

            <div className="food-card">
              <div className="food-input">
                {step >= 2 ? <Typed text={food.name} active={step === 2} speed={60} /> : <em>Enter a food</em>}
              </div>
              <AnimatePresence initial={false}>
                {step >= 3 && (
                  <motion.dl
                    className="estimate"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    {[
                      ['kcal', 'Calories', ''],
                      ['protein', 'Protein', ' g'],
                      ['carbs', 'Carbs', ' g'],
                      ['fat', 'Fat', ' g'],
                    ].map(([key, label, unit]) => (
                      <div key={key}>
                        <dd>
                          <CountUp value={food[key]} />
                          {unit}
                        </dd>
                        <dt>{label}</dt>
                      </div>
                    ))}
                  </motion.dl>
                )}
              </AnimatePresence>
            </div>

            <div className="macros">
              <p>
                <span>Eaten today</span>
                <strong>
                  <CountUp value={total('kcal')} /> kcal
                </strong>
              </p>
              {['protein', 'carbs', 'fat'].map((key) => (
                <div key={key} className="macro">
                  <span>{key[0].toUpperCase() + key.slice(1)}</span>
                  <span className="macro-track">
                    <motion.span
                      className={`macro-fill is-${key}`}
                      initial={false}
                      animate={{ scaleX: Math.min(1, total(key) / GOAL[key]) }}
                      transition={{ duration: 0.8, ease: EASE }}
                    />
                  </span>
                  <span className="font-mono">
                    <CountUp value={total(key)} /> g
                  </span>
                </div>
              ))}
            </div>

            <p className="next-up">
              <Bell size={16} strokeWidth={1.5} />
              <span>
                <small>Next routine</small>
                <strong>
                  {ROUTINES[done].name} at {ROUTINES[done].time}
                </strong>
              </span>
            </p>
          </div>
        </div>

        <div className="nutri-insight">
          <div className="nutri-panel is-grow">
            <p className="demo-label">Where today's macro calories come from</p>
            <div className="split">
              <svg className="donut" viewBox="0 0 120 120" aria-hidden="true">
                {slices.map((s) => (
                  <circle
                    key={s.key}
                    cx="60"
                    cy="60"
                    r="48"
                    stroke={s.color}
                    pathLength="100"
                    strokeDasharray={`${Math.max(0, s.share - 1)} ${101 - s.share}`}
                    strokeDashoffset={-s.start}
                    transform="rotate(-90 60 60)"
                  />
                ))}
                <text x="60" y="64">
                  Macros
                </text>
              </svg>
              <ul>
                {slices.map((s) => (
                  <li key={s.key}>
                    <i style={{ background: s.color }} />
                    <span>{s.label}</span>
                    <b>
                      <CountUp value={s.share} />%
                    </b>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="nutri-panel">
            <p className="demo-label">Left to reach the sample goals</p>
            <dl className="left-list">
              {SPLIT.map((m) => (
                <div key={m.key}>
                  <dt>{m.label}</dt>
                  <dd>
                    <CountUp value={Math.max(0, GOAL[m.key] - total(m.key))} /> g
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </DemoBlock>
  );
}
