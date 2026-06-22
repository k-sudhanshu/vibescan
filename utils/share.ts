import { AnalysisResult } from '@/types';

export function buildShareText(result: AnalysisResult): string {
  const caption = result.captions[result.recommendedCaptionIndex]?.text
    ?? result.captions[0]?.text
    ?? '';
  const tags = result.hashtags.map((t) => (t.startsWith('#') ? t : `#${t}`)).join(' ');

  const lines = [
    caption,
    '',
    tags,
    '',
    `🎵 ${result.music.title} — ${result.music.artist}`,
    `✦ ${result.vibeReport}`,
  ];

  return lines.join('\n').trim();
}

export async function imageUrlToFile(url: string, filename = 'vibescan.jpg'): Promise<File> {
  const res = await fetch(url);
  const blob = await res.blob();
  return new File([blob], filename, { type: blob.type || 'image/jpeg' });
}

export function canNativeShare(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

export async function canShareWithFiles(file: File): Promise<boolean> {
  if (!canNativeShare() || !navigator.canShare) return false;
  try {
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}
