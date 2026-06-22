import { MoodTag, MusicSuggestion } from '@/types';

const LOCAL_MAP: Record<MoodTag, MusicSuggestion[]> = {
  vibrant: [
    { title: 'As It Was', artist: 'Harry Styles', mood: 'vibrant', genre: 'Pop', bpm: 174 },
    { title: 'Levitating', artist: 'Dua Lipa', mood: 'vibrant', genre: 'Pop', bpm: 103 },
    { title: 'Blinding Lights', artist: 'The Weeknd', mood: 'vibrant', genre: 'Synth-pop', bpm: 171 },
  ],
  moody: [
    { title: 'Motion Sickness', artist: 'Phoebe Bridgers', mood: 'moody', genre: 'Indie', bpm: 130 },
    { title: 'Liability', artist: 'Lorde', mood: 'moody', genre: 'Art Pop', bpm: 87 },
    { title: 'The Night We Met', artist: 'Lord Huron', mood: 'moody', genre: 'Indie Folk', bpm: 130 },
  ],
  dramatic: [
    { title: 'Runaway', artist: 'Kanye West', mood: 'dramatic', genre: 'Hip-Hop', bpm: 88 },
    { title: 'Cruel Summer', artist: 'Taylor Swift', mood: 'dramatic', genre: 'Pop', bpm: 170 },
    { title: 'All I Want', artist: 'Kodaline', mood: 'dramatic', genre: 'Indie Rock', bpm: 82 },
  ],
  neutral: [
    { title: 'Golden', artist: 'Harry Styles', mood: 'neutral', genre: 'Pop Rock', bpm: 108 },
    { title: 'Ceilings', artist: 'Lizzy McAlpine', mood: 'neutral', genre: 'Indie Pop', bpm: 142 },
    { title: 'From the Start', artist: 'Laufey', mood: 'neutral', genre: 'Jazz Pop', bpm: 108 },
  ],
};

const INDIAN_MAP: Record<MoodTag, MusicSuggestion[]> = {
  vibrant: [
    { title: 'Kesariya', artist: 'Arijit Singh', mood: 'vibrant', genre: 'Bollywood', bpm: 98 },
    { title: 'Gallan Goodiyaan', artist: 'Shankar-Ehsaan-Loy', mood: 'vibrant', genre: 'Bollywood', bpm: 130 },
    { title: 'Bijlee Bijlee', artist: 'Harrdy Sandhu', mood: 'vibrant', genre: 'Punjabi Pop', bpm: 128 },
    { title: 'Pasoori', artist: 'Ali Sethi, Shae Gill', mood: 'vibrant', genre: 'Indie', bpm: 120 },
  ],
  moody: [
    { title: 'Kabira', artist: 'Tochi Raina, Rekha Bhardwaj', mood: 'moody', genre: 'Bollywood', bpm: 88 },
    { title: 'Tum Hi Ho', artist: 'Arijit Singh', mood: 'moody', genre: 'Bollywood', bpm: 90 },
    { title: 'Channa Mereya', artist: 'Arijit Singh', mood: 'moody', genre: 'Bollywood', bpm: 82 },
    { title: 'Ilahi', artist: 'Arijit Singh', mood: 'moody', genre: 'Bollywood', bpm: 95 },
  ],
  dramatic: [
    { title: 'Apna Bana Le', artist: 'Arijit Singh', mood: 'dramatic', genre: 'Bollywood', bpm: 96 },
    { title: 'Kal Ho Naa Ho', artist: 'Sonu Nigam', mood: 'dramatic', genre: 'Bollywood', bpm: 78 },
    { title: 'Raabta', artist: 'Arijit Singh', mood: 'dramatic', genre: 'Bollywood', bpm: 100 },
    { title: 'Gerua', artist: 'Arijit Singh', mood: 'dramatic', genre: 'Bollywood', bpm: 92 },
  ],
  neutral: [
    { title: 'Ilahi', artist: 'Arijit Singh', mood: 'neutral', genre: 'Bollywood', bpm: 95 },
    { title: 'Phir Le Aya Dil', artist: 'Arijit Singh', mood: 'neutral', genre: 'Bollywood', bpm: 88 },
    { title: 'Khairiyat', artist: 'Arijit Singh', mood: 'neutral', genre: 'Bollywood', bpm: 84 },
    { title: 'Cold/Mess', artist: 'Prateek Kuhad', mood: 'neutral', genre: 'Indie', bpm: 110 },
  ],
};

export function getLocalMusicSuggestion(mood: MoodTag, indianVibe = false): MusicSuggestion {
  const options = indianVibe ? INDIAN_MAP[mood] : LOCAL_MAP[mood];
  return options[Math.floor(Math.random() * options.length)];
}
