import React from 'react';
import { DbDemo } from './DbDemo';
import { SyncDemo } from './SyncDemo';
import { NutritionDemo } from './NutritionDemo';
import { KitDemo } from './KitDemo';
import { BoardDemo } from './BoardDemo';
import { LedgerDemo } from './LedgerDemo';
import './demos.css';

export function Demos() {
  return (
    <section id="studio" className="section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 className="section-title">Watch each app work</h2>
            <p className="section-subtitle">
              Each walkthrough plays as you reach it. Pause it, jump to a step or try the controls
            </p>
          </div>
        </div>

        <DbDemo />
        <SyncDemo />
        <NutritionDemo />
        <KitDemo />
        <BoardDemo />
        <LedgerDemo />
      </div>
    </section>
  );
}
