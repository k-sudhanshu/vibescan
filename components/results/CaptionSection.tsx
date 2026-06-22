'use client';

import { useState } from 'react';
import { Caption, CaptionTone } from '@/types';

interface CaptionSectionProps {
  captions: Caption[];
  recommendedIndex: number;
}

const TONE_META: Record<CaptionTone, { emoji: string; color: string }> = {
  aesthetic: { emoji: '✦', color: '#F07A50' },
  casual: { emoji: '✌', color: '#60A5FA' },
  bold: { emoji: '⚡', color: '#F59E0B' },
  funny: { emoji: '😂', color: '#34D399' },
  professional: { emoji: '◈', color: '#A78BFA' },
};

export default function CaptionSection({ captions, recommendedIndex }: CaptionSectionProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [active, setActive] = useState(recommendedIndex);

  const copy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    } catch {}
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">Captions</h2>
        <span className="section-badge">5 tones</span>
      </div>

      <div className="caption-tabs">
        {captions.map((cap, i) => {
          const meta = TONE_META[cap.tone];
          return (
            <button
              key={cap.id}
              className={`caption-tab ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
              style={i === active ? { '--tab-color': meta.color } as React.CSSProperties : {}}
            >
              <span>{meta.emoji}</span>
              <span>{cap.tone}</span>
              {i === recommendedIndex && <span className="recommended-dot" />}
            </button>
          );
        })}
      </div>

      {captions[active] && (
        <div className="caption-card" key={active}>
          <div className="caption-tone-label">
            <span
              className="caption-tone-badge"
              style={{ background: TONE_META[captions[active].tone].color + '22', color: TONE_META[captions[active].tone].color }}
            >
              {TONE_META[captions[active].tone].emoji} {captions[active].tone}
            </span>
            {active === recommendedIndex && (
              <span className="recommended-badge">★ Recommended</span>
            )}
          </div>
          <p className="caption-text">{captions[active].text}</p>
          <button
            className={`copy-btn ${copied === captions[active].id ? 'copied' : ''}`}
            onClick={() => copy(captions[active].text, captions[active].id)}
          >
            {copied === captions[active].id ? '✓ Copied!' : 'Copy caption'}
          </button>
        </div>
      )}
    </div>
  );
}
