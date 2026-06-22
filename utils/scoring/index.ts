import { ImageScore, MoodTag, UploadedImage } from '@/types';
import { computeSharpness } from './sharpness';
import { computeExposure } from './exposure';
import { computeSaturation } from './saturation';

export async function scoreImage(file: File): Promise<ImageScore> {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);

      const imageData = ctx.getImageData(0, 0, size, size);
      const sharpness = computeSharpness(imageData);
      const { brightness, contrast } = computeExposure(imageData);
      const saturation = computeSaturation(imageData);
      const resolution = Math.min(100, (file.size / 1024 / 500) * 100);

      const composite =
        sharpness * 0.35 +
        brightness * 0.2 +
        contrast * 0.2 +
        saturation * 0.15 +
        resolution * 0.1;

      resolve({
        sharpness: Math.round(sharpness),
        brightness: Math.round(brightness),
        contrast: Math.round(contrast),
        saturation: Math.round(saturation),
        resolution: Math.round(resolution),
        composite: Math.round(composite),
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({
        sharpness: 50,
        brightness: 50,
        contrast: 50,
        saturation: 50,
        resolution: 50,
        composite: 50,
      });
    };

    img.src = url;
  });
}

export async function pickBestImage(
  images: UploadedImage[]
): Promise<{ best: UploadedImage; score: ImageScore }> {
  const scored = await Promise.all(
    images.map(async (img) => ({ img, score: await scoreImage(img.file) }))
  );

  scored.sort((a, b) => b.score.composite - a.score.composite);
  return { best: scored[0].img, score: scored[0].score };
}

export function deriveMood(score: ImageScore): MoodTag {
  if (score.brightness > 65 && score.saturation > 60) return 'vibrant';
  if (score.brightness < 40) return 'moody';
  if (score.contrast > 70) return 'dramatic';
  return 'neutral';
}
