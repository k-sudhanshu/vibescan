import { MoodTag, MusicSuggestion } from '@/types';
import { getLastFmSuggestion } from './lastfm';
import { getDeezerSuggestion } from './deezer';
import { getLocalMusicSuggestion } from './local-map';

export async function getMusicSuggestion(
  mood: MoodTag,
  options?: { indianVibe?: boolean }
): Promise<MusicSuggestion> {
  const indianVibe = options?.indianVibe ?? false;
  const apiKey = process.env.NEXT_PUBLIC_LASTFM_KEY || '';

  const timeout = (ms: number) =>
    new Promise<null>((resolve) => setTimeout(() => resolve(null), ms));

  const deezer = await Promise.race([getDeezerSuggestion(mood, indianVibe), timeout(4000)]);
  if (deezer) return deezer;

  if (apiKey && !indianVibe) {
    const lastfm = await Promise.race([getLastFmSuggestion(mood, apiKey), timeout(3000)]);
    if (lastfm) return lastfm;
  }

  return getLocalMusicSuggestion(mood, indianVibe);
}
