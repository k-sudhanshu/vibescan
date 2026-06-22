export function computeSharpness(imageData: ImageData): number {
  const data = imageData.data;
  const width = imageData.width;
  const height = imageData.height;
  let sum = 0;
  let count = 0;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = (y * width + x) * 4;
      const above = ((y - 1) * width + x) * 4;
      const below = ((y + 1) * width + x) * 4;
      const left = (y * width + (x - 1)) * 4;
      const right = (y * width + (x + 1)) * 4;

      const lum = (c: number) => 0.299 * data[c] + 0.587 * data[c + 1] + 0.114 * data[c + 2];
      const laplacian = Math.abs(4 * lum(i) - lum(above) - lum(below) - lum(left) - lum(right));
      sum += laplacian;
      count++;
    }
  }

  const avg = sum / count;
  return Math.min(100, (avg / 30) * 100);
}
