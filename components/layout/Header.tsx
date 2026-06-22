'use client';

import { useEffect, useState } from 'react';

export default function Header() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const t = (document.documentElement.dataset.theme as 'light' | 'dark') || 'light';
    setTheme(t);
  }, []);

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('vs-theme', next); } catch {}
  };

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">VibeScan</span>
          <span className="logo-tag">AI</span>
        </div>
        <button className="theme-toggle" onClick={toggle} aria-label="Toggle theme">
          {theme === 'light' ? '◑' : '○'}
        </button>
      </div>
    </header>
  );
}
