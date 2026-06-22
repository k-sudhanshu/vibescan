'use client';

import { useState } from 'react';

interface ExtraContentProps {
  storyText: string;
  statusText: string;
  thoughtText: string;
}

export default function ExtraContent({ storyText, statusText, thoughtText }: ExtraContentProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {}
  };

  const cards = [
    { key: 'story', label: 'IG Story', icon: '◎', text: storyText, color: '#60A5FA' },
    { key: 'status', label: 'Status', icon: '◉', text: statusText, color: '#34D399' },
    { key: 'thought', label: 'Thought', icon: '✦', text: thoughtText, color: '#F59E0B' },
  ];

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">More Copy</h2>
        <span className="section-badge">story · status · thought</span>
      </div>

      <div className="extra-grid">
        {cards.map((card) => (
          <div key={card.key} className="extra-card">
            <div className="extra-card-header">
              <span className="extra-icon" style={{ color: card.color }}>{card.icon}</span>
              <span className="extra-label">{card.label}</span>
            </div>
            <p className="extra-text">{card.text}</p>
            <button
              className={`copy-btn-sm ${copied === card.key ? 'copied' : ''}`}
              onClick={() => copy(card.text, card.key)}
            >
              {copied === card.key ? '✓' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
