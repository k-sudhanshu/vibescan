'use client';

import { useState, useRef } from 'react';
import { MusicSuggestion } from '@/types';

interface MusicCardProps {
  music: MusicSuggestion;
  indianVibe?: boolean;
}

export default function MusicCard({ music, indianVibe }: MusicCardProps) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!music.previewUrl) return;

    if (!audioRef.current) {
      audioRef.current = new Audio(music.previewUrl);
      audioRef.current.onended = () => setPlaying(false);
    }

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => setPlaying(false));
      setPlaying(true);
    }
  };

  const moodColors: Record<string, string> = {
    vibrant: '#F07A50',
    moody: '#7C9EF8',
    dramatic: '#A78BFA',
    neutral: '#34D399',
  };
  const color = moodColors[music.mood] || '#F07A50';

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">Soundtrack</h2>
        <span className="section-badge">
          {indianVibe ? '🇮🇳 indian vibe match' : 'matched to your vibe'}
        </span>
      </div>

      <div className="music-card">
        <div className="music-artwork" style={{ '--music-color': color } as React.CSSProperties}>
          <div className="music-vinyl">
            <div className={`music-vinyl-inner ${playing ? 'spinning' : ''}`}>
              ♪
            </div>
          </div>
        </div>

        <div className="music-info">
          <div className="music-title">{music.title}</div>
          <div className="music-artist">{music.artist}</div>
          <div className="music-meta">
            <span className="music-tag">{music.genre}</span>
            <span className="music-tag">{music.bpm} BPM</span>
            <span className="music-tag" style={{ color }}>{music.mood}</span>
          </div>
          {music.previewUrl && (
            <button className="play-btn" onClick={togglePlay} style={{ '--btn-color': color } as React.CSSProperties}>
              {playing ? '⏸ Pause' : '▶ Preview'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
