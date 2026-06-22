'use client';

import { useEffect, useState } from 'react';
import { ImageScore } from '@/types';

interface ScoreRingProps { score: ImageScore; }

const METRICS = [
  { key: 'sharpness'  as const, label: 'Sharp',    color: '#00F5FF' },
  { key: 'brightness' as const, label: 'Light',    color: '#FFB830' },
  { key: 'contrast'   as const, label: 'Contrast', color: '#60A5FA' },
  { key: 'saturation' as const, label: 'Color',    color: '#00FF88' },
  { key: 'resolution' as const, label: 'Size',     color: '#9B5CFF' },
] as const;

export default function ScoreRing({ score }: ScoreRingProps) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 120);
    return () => clearTimeout(t);
  }, []);

  const r     = 68;
  const circ  = 2 * Math.PI * r;
  const pct   = score.composite / 100;
  const offset = circ - (animated ? pct : 0) * circ;

  // Color gradient based on score
  const scoreColor =
    score.composite >= 75 ? '#00F5FF' :
    score.composite >= 50 ? '#FFB830' : '#FF3CAC';

  return (
    <div className="score-ring-wrap">
      <div className="score-ring-main">
        <svg
          className="score-svg"
          viewBox="0 0 180 180"
          width="180"
          height="180"
        >
          <defs>
            <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#00F5FF" />
              <stop offset="50%"  stopColor="#9B5CFF" />
              <stop offset="100%" stopColor="#FF3CAC" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Track ring */}
          <circle
            cx="90" cy="90" r={r}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="10"
          />

          {/* Animated fill */}
          <circle
            cx="90" cy="90" r={r}
            fill="none"
            stroke="url(#ring-grad)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            transform="rotate(-90 90 90)"
            filter="url(#glow)"
            style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.34,1.56,0.64,1)' }}
          />

          {/* Score number */}
          <text
            x="90" y="82"
            textAnchor="middle"
            fontSize="34"
            fontWeight="700"
            fill={scoreColor}
            fontFamily="Clash Display, sans-serif"
            style={{ filter: `drop-shadow(0 0 8px ${scoreColor}80)` }}
          >
            {score.composite}
          </text>

          {/* Label */}
          <text
            x="90" y="101"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="rgba(255,255,255,0.3)"
            fontFamily="Cabinet Grotesk, sans-serif"
            letterSpacing="2"
          >
            VIBE SCORE
          </text>
        </svg>
      </div>

      <div className="score-metrics">
        {METRICS.map(({ key, label, color }, i) => (
          <div key={key} className="score-metric" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="score-metric-top">
              <span className="score-metric-label">{label}</span>
              <span className="score-metric-val" style={{ color }}>{score[key]}</span>
            </div>
            <div className="score-bar-track">
              <div
                className="score-bar-fill"
                style={{
                  width: animated ? `${score[key]}%` : '0%',
                  background: color,
                  boxShadow: `0 0 6px ${color}60`,
                  transition: `width 1.1s cubic-bezier(0.34,1.56,0.64,1) ${i * 80}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
