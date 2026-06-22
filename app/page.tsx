'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { AppState, AnalysisResult, UploadedImage, ImageScore, MoodTag } from '@/types';
import Header from '@/components/layout/Header';
import UploadZone from '@/components/upload/UploadZone';
import LoadingScreen from '@/components/analysis/LoadingScreen';
import ResultCard from '@/components/results/ResultCard';
import { pickBestImage, deriveMood } from '@/utils/scoring';
import { resizeToBase64 } from '@/utils/image';
import { parseAIResponse } from '@/services/ai/caption';
import { getMusicSuggestion } from '@/services/music';
import { clearAllCache } from '@/services/ai/cache';

export default function Home() {
  useEffect(() => { clearAllCache(); }, []);
  const [appState, setAppState] = useState<AppState>('upload');
  const [images,   setImages  ] = useState<UploadedImage[]>([]);
  const [result,   setResult  ] = useState<AnalysisResult | null>(null);
  const [error,    setError   ] = useState<string | null>(null);
  const [aiNotice, setAiNotice] = useState<string | null>(null);

  // Keep last scan context so "Retry with AI" can re-call without re-uploading
  const lastScan = useRef<{ file: File; url: string; id: string; score: ImageScore; mood: MoodTag } | null>(null);

  const addImages = useCallback((files: File[]) => {
    const newImgs: UploadedImage[] = files.map((f) => ({
      id:   `${f.name}-${f.size}-${Date.now()}-${Math.random()}`,
      file: f,
      url:  URL.createObjectURL(f),
    }));
    setImages((prev) => [...prev, ...newImgs].slice(0, 10));
  }, []);

  const removeImage = useCallback((id: string) => {
    setImages((prev) => {
      const img = prev.find((i) => i.id === id);
      if (img) URL.revokeObjectURL(img.url);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const runAnalysis = async (
    file: File,
    url: string,
    id: string,
    score: ImageScore,
    mood: MoodTag
  ) => {
    lastScan.current = { file, url, id, score, mood };

    const base64 = await resizeToBase64(file);
    const res    = await fetch('/api/analyze', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ base64, mood }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Analysis failed');
    }

    const aiText = data.result || '';
    if (data.source === 'template' && data.message) {
      setAiNotice(`AI unavailable (${data.message}). Showing template captions.`);
    } else if (data.source === 'ai') {
      setAiNotice(null);
    }

    const aiData = await parseAIResponse(aiText, mood);
    const indianVibe = aiData.vibeLocale === 'india';
    const music  = await getMusicSuggestion(mood, { indianVibe });
    setResult({ bestImage: { url, id }, score, music, ...aiData } as AnalysisResult);
    setAppState('result');
  };

  const handleAnalyze = async () => {
    if (!images.length) return;
    setError(null);
    setAiNotice(null);
    setAppState('analyzing');

    try {
      const { best, score } = await pickBestImage(images);
      const mood = deriveMood(score);
      await runAnalysis(best.file, best.url, best.id, score, mood);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setAppState('upload');
    }
  };

  const handleRetryAI = async () => {
    const scan = lastScan.current;
    if (!scan) return;
    setError(null);
    setAiNotice(null);
    setAppState('analyzing');

    try {
      await runAnalysis(scan.file, scan.url, scan.id, scan.score, scan.mood);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setAppState('result');
    }
  };

  const handleStartOver = () => {
    images.forEach((img) => URL.revokeObjectURL(img.url));
    setImages([]);
    setResult(null);
    setError(null);
    setAiNotice(null);
    lastScan.current = null;
    setAppState('upload');
  };

  return (
    <div className="app">
      <Header />
      <main className="main">

        {appState === 'upload' && (
          <div className="upload-section page-enter">
            <div className="upload-hero">
              <div className="upload-eyebrow">Vibe Analysis Engine v3.0</div>
              <h1 className="upload-headline">
                <span className="line-1">Drop your photo.</span>
                <span className="line-2">We&apos;ll read its vibe.</span>
              </h1>
              <p className="upload-sub">
                AI captions · hashtags · Instagram strategy · mood-matched music — all in one scan.
              </p>
            </div>

            {error && (
              <div className="error-banner">
                <span>⚠ {error}</span>
                <button onClick={() => setError(null)}>×</button>
              </div>
            )}

            <UploadZone images={images} onAdd={addImages} onRemove={removeImage} />

            {images.length > 0 && (
              <div className="upload-actions">
                <p className="upload-note">
                  <span className="accent">{images.length}</span> photo{images.length > 1 ? 's' : ''} loaded
                  {images.length > 1 && ' — best one auto-selected by AI'}
                </p>
                <button className="btn-analyze" onClick={handleAnalyze}>
                  Scan the Vibe <span className="btn-arrow">→</span>
                </button>
              </div>
            )}
          </div>
        )}

        {appState === 'analyzing' && <LoadingScreen />}

        {appState === 'result' && result && (
          <>
            {aiNotice && (
              <div className="error-banner" style={{ marginBottom: '1rem' }}>
                <span>⚠ {aiNotice}</span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button
                    className="btn-analyze"
                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                    onClick={handleRetryAI}
                  >
                    Retry with AI
                  </button>
                  <button onClick={() => setAiNotice(null)}>×</button>
                </div>
              </div>
            )}
            <ResultCard result={result} onStartOver={handleStartOver} />
          </>
        )}

      </main>
    </div>
  );
}
