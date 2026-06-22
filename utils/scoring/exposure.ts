export function computeExposure(imageData: ImageData): {
  brightness: number;
  contrast: number;
} {
  const data = imageData.data;
  const pixelCount = data.length / 4;
  let brightnessSum = 0;
  const luminances: number[] = [];

  for (let i = 0; i < data.length; i += 4) {
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    brightnessSum += lum;
    luminances.push(lum);
  }

  const avgBrightness = brightnessSum / pixelCount;
  const normalizedBrightness = (avgBrightness / 255) * 100;

  // Brightness score: penalize too dark or too bright
  let brightness: number;
  if (normalizedBrightness >= 30 && normalizedBrightness <= 75) {
    brightness = 100;
  } else if (normalizedBrightness < 30) {
    brightness = (normalizedBrightness / 30) * 100;
  } else {
    brightness = Math.max(0, 100 - ((normalizedBrightness - 75) / 25) * 100);
  }

  // Contrast: standard deviation of luminance
  const variance =
    luminances.reduce((acc, lum) => acc + Math.pow(lum - avgBrightness, 2), 0) /
    pixelCount;
  const stdDev = Math.sqrt(variance);
  const contrast = Math.min(100, (stdDev / 80) * 100);

  return { brightness: Math.round(brightness), contrast: Math.round(contrast) };
}
