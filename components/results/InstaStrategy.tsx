'use client';

import { useState } from 'react';
import { InstaStrategy } from '@/types';

interface InstaStrategyProps {
  strategy: InstaStrategy;
}

const TABS = [
  { key: 'feed' as const, label: 'Feed', icon: '▦', color: '#F07A50' },
  { key: 'story' as const, label: 'Story', icon: '◎', color: '#60A5FA' },
  { key: 'reel' as const, label: 'Reel', icon: '▶', color: '#A78BFA' },
];

export default function InstaStrategyPanel({ strategy }: InstaStrategyProps) {
  const [active, setActive] = useState<'feed' | 'story' | 'reel'>('feed');
  const tab = TABS.find((t) => t.key === active)!;

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">Instagram Strategy</h2>
      </div>

      <div className="strategy-tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`strategy-tab ${active === t.key ? 'active' : ''}`}
            onClick={() => setActive(t.key)}
            style={active === t.key ? { color: t.color, borderColor: t.color } as React.CSSProperties : {}}
          >
            <span className="strategy-tab-icon">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div className="strategy-card" key={active}>
        <div
          className="strategy-icon-large"
          style={{ color: tab.color }}
        >
          {tab.icon}
        </div>
        <p className="strategy-text">{strategy[active]}</p>
      </div>
    </div>
  );
}
