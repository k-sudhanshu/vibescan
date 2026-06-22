import { AnalysisResult } from '@/types';

/** @deprecated Cache disabled — always call AI fresh on every scan. */
export function getCacheKey(file: File): string {
  return `${file.name}-${file.size}-${file.lastModified}`;
}

/** Cache reads disabled so every scan calls Gemini. */
export function getCached(_key: string): Partial<AnalysisResult> | null {
  return null;
}

/** Cache writes disabled. */
export function setCached(_key: string, _data: Partial<AnalysisResult>): void {
  // no-op
}

/** Clear any leftover cache entries from older versions. */
export function clearAllCache(): void {
  try {
    if (typeof window === 'undefined') return;
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('vs_')) keysToRemove.push(key);
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  } catch {
    // silently ignore
  }
}
