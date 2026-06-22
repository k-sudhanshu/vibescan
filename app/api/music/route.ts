import { NextRequest, NextResponse } from 'next/server';
import { getLastFmSuggestion } from '@/services/music/lastfm';
import { getLocalMusicSuggestion } from '@/services/music/local-map';
import type { MoodTag, MusicSuggestion } from '@/types';

function normalizeMood(raw: string | null): MoodTag {
  if (raw === 'vibrant' || raw === 'moody' || raw === 'dramatic' || raw === 'neutral') {
    return raw;
  }
  return 'neutral';
}

const INDIAN_DEEZER_QUERIES: Record<MoodTag, string> = {
  vibrant: 'bollywood party punjabi',
  moody: 'arijit singh sad hindi',
  dramatic: 'bollywood romantic epic',
  neutral: 'prateek kuhad indie hindi',
};

const HINDI_BY_MOOD: Record<MoodTag, MusicSuggestion[]> = {
  vibrant: [
    { title: 'Kesariya', artist: 'Arijit Singh', mood: 'vibrant', genre: 'Bollywood', bpm: 98 },
    { title: 'Gallan Goodiyaan', artist: 'Shankar-Ehsaan-Loy', mood: 'vibrant', genre: 'Bollywood', bpm: 130 },
    { title: 'Pasoori', artist: 'Ali Sethi, Shae Gill', mood: 'vibrant', genre: 'Indie', bpm: 120 },
  ],
  moody: [
    { title: 'Kabira', artist: 'Tochi Raina, Rekha Bhardwaj', mood: 'moody', genre: 'Bollywood', bpm: 88 },
    { title: 'Tum Hi Ho', artist: 'Arijit Singh', mood: 'moody', genre: 'Bollywood', bpm: 90 },
    { title: 'Channa Mereya', artist: 'Arijit Singh', mood: 'moody', genre: 'Bollywood', bpm: 82 },
  ],
  dramatic: [
    { title: 'Apna Bana Le', artist: 'Arijit Singh', mood: 'dramatic', genre: 'Bollywood', bpm: 96 },
    { title: 'Kal Ho Naa Ho', artist: 'Sonu Nigam', mood: 'dramatic', genre: 'Bollywood', bpm: 78 },
    { title: 'Raabta', artist: 'Arijit Singh', mood: 'dramatic', genre: 'Bollywood', bpm: 100 },
  ],
  neutral: [
    { title: 'Ilahi', artist: 'Arijit Singh', mood: 'neutral', genre: 'Bollywood', bpm: 95 },
    { title: 'Khairiyat', artist: 'Arijit Singh', mood: 'neutral', genre: 'Bollywood', bpm: 84 },
    { title: 'Cold/Mess', artist: 'Prateek Kuhad', mood: 'neutral', genre: 'Indie', bpm: 110 },
  ],
};

function pickHindiFallback(mood: MoodTag): MusicSuggestion {
  const options = HINDI_BY_MOOD[mood];
  return options[Math.floor(Math.random() * options.length)];
}

function toResponse(track: MusicSuggestion, source: string) {
  return NextResponse.json({
    track: {
      title: track.title,
      artist: { name: track.artist },
      preview: track.previewUrl ?? null,
      genre: track.genre,
    },
    tracks: [track],
    source,
  });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mood = normalizeMood(searchParams.get('mood'));
  const hint = (searchParams.get('hint') || '').toLowerCase();
  const lang = (searchParams.get('lang') || '').toLowerCase();
  const wantsHindi = hint === 'indian' || lang === 'hi';
  const q = wantsHindi
    ? INDIAN_DEEZER_QUERIES[mood]
    : (searchParams.get('q') || 'chill');

  try {
    const res = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=10`);
    if (res.ok) {
      const data = await res.json();
      const tracks = Array.isArray(data?.data) ? data.data : [];

      if (tracks.length > 0) {
        const top = tracks.slice(0, 4);
        const normalized = top.map((t: { title: string; artist?: { name?: string }; preview?: string }): MusicSuggestion => ({
          title: t.title,
          artist: t.artist?.name ?? 'Unknown',
          mood,
          genre: wantsHindi ? 'Bollywood' : q,
          bpm: 120,
          previewUrl: t.preview,
        }));

        const first = normalized[0];
        return NextResponse.json({
          track: {
            title: first.title,
            artist: { name: first.artist },
            preview: first.previewUrl ?? null,
            genre: first.genre,
          },
          tracks: normalized,
          source: wantsHindi ? 'deezer_indian' : 'deezer',
        });
      }
    }

    const apiKey = process.env.NEXT_PUBLIC_LASTFM_KEY || '';
    if (apiKey && !wantsHindi) {
      const lastfm = await getLastFmSuggestion(mood, apiKey);
      if (lastfm) return toResponse(lastfm, 'lastfm');
    }

    if (wantsHindi) {
      return toResponse(pickHindiFallback(mood), 'hindi_fallback');
    }

    return toResponse(getLocalMusicSuggestion(mood), 'local');
  } catch {
    if (wantsHindi) {
      return toResponse(pickHindiFallback(mood), 'hindi_fallback');
    }
    return toResponse(getLocalMusicSuggestion(mood), 'local');
  }
}
