'use client';

import { useState } from 'react';
import { AnalysisResult } from '@/types';
import {
  buildShareText,
  imageUrlToFile,
  canNativeShare,
  canShareWithFiles,
} from '@/utils/share';

interface DirectShareButtonProps {
  result: AnalysisResult;
}

type ShareStatus = 'idle' | 'sharing' | 'copied' | 'shared' | 'error';

export default function DirectShareButton({ result }: DirectShareButtonProps) {
  const [status, setStatus] = useState<ShareStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const copyFallback = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setStatus('copied');
    setTimeout(() => setStatus('idle'), 3000);
  };

  const handleShare = async () => {
    setErrorMsg(null);
    setStatus('sharing');

    const text = buildShareText(result);
    const title = 'VibeScan — My vibe';

    try {
      if (!canNativeShare()) {
        await copyFallback(text);
        return;
      }

      const imageFile = await imageUrlToFile(result.bestImage.url);
      const shareWithImage = await canShareWithFiles(imageFile);

      if (shareWithImage) {
        await navigator.share({
          title,
          text,
          files: [imageFile],
        });
      } else {
        await navigator.share({ title, text });
      }

      setStatus('shared');
      setTimeout(() => setStatus('idle'), 2500);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setStatus('idle');
        return;
      }
      try {
        await copyFallback(text);
      } catch {
        setStatus('error');
        setErrorMsg('Share failed. Try copying the caption manually.');
        setTimeout(() => { setStatus('idle'); setErrorMsg(null); }, 4000);
      }
    }
  };

  const label = {
    idle: '↗ Direct Share',
    sharing: 'Opening share…',
    copied: '✓ Copied — paste in any app',
    shared: '✓ Shared!',
    error: '⚠ Share failed',
  }[status];

  return (
    <div className="direct-share-wrap">
      <button
        className="btn-direct-share"
        onClick={handleShare}
        disabled={status === 'sharing'}
        type="button"
      >
        {label}
      </button>
      <p className="direct-share-hint">
        {canNativeShare()
          ? 'Opens your device share menu — pick Instagram, WhatsApp, Messages, or any app.'
          : 'Share menu not available on this browser — caption copied to clipboard instead.'}
      </p>
      {errorMsg && <p className="direct-share-error">{errorMsg}</p>}
    </div>
  );
}
