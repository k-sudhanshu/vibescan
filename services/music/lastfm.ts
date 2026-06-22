import { MoodTag, MusicSuggestion } from '@/types';

const MOOD_TAGS: Record<MoodTag, string> = {
  vibrant: 'pop',
  moody: 'indie',
  dramatic: 'cinematic',
  neutral: 'chill',
};

export async function getLastFmSuggestion(
  mood: MoodTag,
  apiKey: string
): Promise<MusicSuggestion | null> {
  try {
    const tag = MOOD_TAGS[mood];
    const url = `https://ws.audioscrobbler.com/2.0/?method=tag.gettoptracks&tag=${tag}&api_key=${apiKey}&format=json&limit=10`;
    const res = await fetch(url);
    if (!res.ok) return null;

    const data = await res.json();
    const tracks = data?.tracks?.track;
    if (!tracks || tracks.length === 0) return null;

    const track = tracks[Math.floor(Math.random() * Math.min(5, tracks.length))];
    return {
      title: track.name,
      artist: track.artist.name,
      mood,
      genre: tag,
      bpm: 120,
    };
  } catch {
    return null;
  }
}
