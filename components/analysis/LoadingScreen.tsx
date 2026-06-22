'use client';

import { useEffect, useState } from 'react';

const STEPS = [
  { label: 'Scoring image quality',   code: 'SYS.ANALYZE.SHARPNESS' },
  { label: 'Selecting best frame',    code: 'SYS.PICK.OPTIMAL' },
  { label: 'Reading the vibe',        code: 'AI.VIBE.DETECT' },
  { label: 'Crafting captions',       code: 'AI.GEN.CAPTIONS' },
  { label: 'Generating hashtags',     code: 'AI.GEN.HASHTAGS' },
  { label: 'Finding your soundtrack', code: 'MUSIC.MATCH.MOOD' },
];

export default function LoadingScreen() {
  const [step, setStep]         = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const si = setInterval(() => setStep((s) => s < STEPS.length - 1 ? s + 1 : s), 900);
    const pi = setInterval(() => {
      setProgress((p) => {
        if (p >= 95) return p;
        return Math.min(95, p + (p < 60 ? 3 : p < 85 ? 1.5 : 0.4));
      });
    }, 100);
    return () => { clearInterval(si); clearInterval(pi); };
  }, []);

  return (
    <div className="loading-screen">
      {/* Holographic orb */}
      <div className="loading-orb">
        <div className="orb-ring orb-ring-1" />
        <div className="orb-ring orb-ring-2" />
        <div className="orb-ring orb-ring-3" />
        <div className="orb-ring orb-ring-4" />
        <div className="orb-center" />
      </div>

      {/* Labels */}
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
        <div className="loading-step-code">{STEPS[step].code}</div>
        <div className="loading-label">{STEPS[step].label}…</div>
      </div>

      {/* Progress bar */}
      <div className="loading-bar-track">
        <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Step dots */}
      <div className="loading-steps">
        {STEPS.map((_, i) => (
          <span
            key={i}
            className={`loading-dot ${i < step ? 'done' : i === step ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}
