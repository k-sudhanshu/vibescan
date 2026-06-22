import { MoodTag, MusicSuggestion } from '@/types';

const MOOD_QUERIES: Record<MoodTag, string> = {
  vibrant: 'upbeat pop 2024',
  moody: 'indie sad acoustic',
  dramatic: 'cinematic epic',
  neutral: 'chill lo-fi',
};

const INDIAN_MOOD_QUERIES: Record<MoodTag, string> = {
  vibrant: 'bollywood party punjabi dance',
  moody: 'arijit singh hindi sad',
  dramatic: 'bollywood epic love',
  neutral: 'prateek kuhad indie hindi chill',
};

export async function getDeezerSuggestion(
  mood: MoodTag,
  indianVibe = false
): Promise<MusicSuggestion | null> {
  try {
    const query = encodeURIComponent(indianVibe ? INDIAN_MOOD_QUERIES[mood] : MOOD_QUERIES[mood]);
    const hint = indianVibe ? '&hint=indian' : '';
    const res = await fetch(`/api/music?q=${query}&mood=${mood}${hint}`);
    if (!res.ok) return null;

    const data = await res.json();
    if (!data?.track) return null;

    return {
      title: data.track.title,
      artist: data.track.artist.name,
      mood,
      genre: indianVibe ? (data.track.genre || 'Bollywood') : (data.track.genre || MOOD_QUERIES[mood]),
      bpm: 120,
      previewUrl: data.track.preview,
    };
  } catch {
    return null;
  }
}
