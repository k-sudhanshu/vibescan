'use client';

import { useState, useRef, useEffect } from 'react';

interface EnhancementPanelProps {
  imageUrl: string;
}

type CropMode = 'post' | 'story' | 'profile';

const CROP_RATIOS: Record<CropMode, { w: number; h: number; label: string }> = {
  post: { w: 1, h: 1, label: 'Post (1:1)' },
  story: { w: 9, h: 16, label: 'Story (9:16)' },
  profile: { w: 1, h: 1, label: 'Profile (circle)' },
};

export default function EnhancementPanel({ imageUrl }: EnhancementPanelProps) {
  const [mode, setMode] = useState<CropMode>('post');
  const [downloaded, setDownloaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previewRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    drawPreview();
  }, [imageUrl, mode]);

  const drawPreview = () => {
    const canvas = previewRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const ratio = CROP_RATIOS[mode];
      const targetW = 280;
      const targetH = Math.round((targetW * ratio.h) / ratio.w);
      canvas.width = targetW;
      canvas.height = targetH;

      // Fit-cover crop
      const imgRatio = img.width / img.height;
      const targetRatio = targetW / targetH;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;

      if (imgRatio > targetRatio) {
        sw = img.height * targetRatio;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / targetRatio;
        sy = (img.height - sh) / 2;
      }

      if (mode === 'profile') {
        ctx.beginPath();
        ctx.arc(targetW / 2, targetH / 2, targetW / 2, 0, Math.PI * 2);
        ctx.clip();
      }

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
    };
    img.src = imageUrl;
  };

  const download = () => {
    const canvas = previewRef.current;
    if (!canvas) return;

    // Draw full-res version
    const fullCanvas = document.createElement('canvas');
    const ratio = CROP_RATIOS[mode];
    const size = 1080;
    fullCanvas.width = size;
    fullCanvas.height = Math.round((size * ratio.h) / ratio.w);
    const ctx = fullCanvas.getContext('2d')!;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const imgRatio = img.width / img.height;
      const targetRatio = fullCanvas.width / fullCanvas.height;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (imgRatio > targetRatio) {
        sw = img.height * targetRatio;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / targetRatio;
        sy = (img.height - sh) / 2;
      }

      if (mode === 'profile') {
        ctx.beginPath();
        ctx.arc(fullCanvas.width / 2, fullCanvas.height / 2, fullCanvas.width / 2, 0, Math.PI * 2);
        ctx.clip();
      }

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, fullCanvas.width, fullCanvas.height);

      const link = document.createElement('a');
      link.download = `vibescan-${mode}-${Date.now()}.jpg`;
      link.href = fullCanvas.toDataURL('image/jpeg', 0.92);
      link.click();
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2000);
    };
    img.src = imageUrl;
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">Export</h2>
        <span className="section-badge">crop + download</span>
      </div>

      <div className="enhance-tabs">
        {(Object.keys(CROP_RATIOS) as CropMode[]).map((m) => (
          <button
            key={m}
            className={`enhance-tab ${mode === m ? 'active' : ''}`}
            onClick={() => setMode(m)}
          >
            {CROP_RATIOS[m].label}
          </button>
        ))}
      </div>

      <div className="enhance-preview">
        <canvas ref={previewRef} className="preview-canvas" />
      </div>

      <button className="btn-download" onClick={download}>
        {downloaded ? '✓ Downloaded!' : '↓ Download ' + CROP_RATIOS[mode].label}
      </button>
    </div>
  );
}
