'use client';

import { AnalysisResult } from '@/types';
import ScoreRing from './ScoreRing';
import CaptionSection from './CaptionSection';
import HashtagPanel from './HashtagPanel';
import InstaStrategyPanel from './InstaStrategy';
import ExtraContent from './ExtraContent';
import MusicCard from './MusicCard';
import EnhancementPanel from './EnhancementPanel';
import DirectShareButton from './DirectShareButton';

interface ResultCardProps {
  result: AnalysisResult;
  onStartOver: () => void;
}

export default function ResultCard({ result, onStartOver }: ResultCardProps) {
  return (
    <div className="result-page page-enter">

      {/* ── Hero: Image + Score ring side-by-side ── */}
      <div className="result-hero">
        <div className="result-image-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={result.bestImage.url} alt="Best photo" className="result-image" />
        </div>
        <div className="result-score-wrap">
          <ScoreRing score={result.score} />
        </div>
      </div>

      {/* ── Vibe Report ── */}
      <div className="vibe-report">
        <span className="vibe-label">◈ Vibe Report</span>
        <p className="vibe-text">{result.vibeReport}</p>
      </div>

      {/* ── Captions ── */}
      <CaptionSection
        captions={result.captions}
        recommendedIndex={result.recommendedCaptionIndex}
      />

      {/* ── Hashtags ── */}
      <HashtagPanel hashtags={result.hashtags} />

      {/* ── Instagram Strategy ── */}
      <InstaStrategyPanel strategy={result.strategy} />

      {/* ── Extra Copy ── */}
      <ExtraContent
        storyText={result.storyText}
        statusText={result.statusText}
        thoughtText={result.thoughtText}
      />

      {/* ── Music ── */}
      <MusicCard music={result.music} indianVibe={result.vibeLocale === 'india'} />

      {/* ── Export ── */}
      <EnhancementPanel imageUrl={result.bestImage.url} />

      {/* ── Direct Share ── */}
      <DirectShareButton result={result} />

      {/* ── Start Over ── */}
      <div className="start-over-wrap">
        <button className="btn-start-over" onClick={onStartOver}>
          ↺ Scan another photo
        </button>
      </div>

    </div>
  );
}
