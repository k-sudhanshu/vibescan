'use client';

import { useState } from 'react';

interface HashtagPanelProps {
  hashtags: string[];
}

export default function HashtagPanel({ hashtags }: HashtagPanelProps) {
  const [copied, setCopied] = useState(false);

  const copyAll = async () => {
    const text = hashtags.map((h) => `#${h}`).join(' ');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">Hashtags</h2>
        <button
          className={`copy-btn-sm ${copied ? 'copied' : ''}`}
          onClick={copyAll}
        >
          {copied ? '✓ Copied all' : 'Copy all'}
        </button>
      </div>
      <div className="hashtag-grid">
        {hashtags.map((tag) => (
          <span key={tag} className="hashtag-pill">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
