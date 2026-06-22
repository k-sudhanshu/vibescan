export type CaptionTone = 'aesthetic' | 'casual' | 'bold' | 'funny' | 'professional';
export type MoodTag = 'vibrant' | 'moody' | 'dramatic' | 'neutral';
export type AppState = 'upload' | 'analyzing' | 'result';

export interface UploadedImage {
  id: string;
  file: File;
  url: string;
}

export interface ImageScore {
  sharpness: number;
  brightness: number;
  contrast: number;
  saturation: number;
  resolution: number;
  composite: number;
}

export interface Caption {
  id: string;
  tone: CaptionTone;
  text: string;
}

export interface MusicSuggestion {
  title: string;
  artist: string;
  mood: string;
  genre: string;
  bpm: number;
  previewUrl?: string;
}

export interface InstaStrategy {
  feed: string;
  story: string;
  reel: string;
}

export type VibeLocale = 'india' | 'global';

export interface AnalysisResult {
  bestImage: { url: string; id: string };
  score: ImageScore;
  vibeReport: string;
  captions: Caption[];
  recommendedCaptionIndex: number;
  hashtags: string[];
  strategy: InstaStrategy;
  storyText: string;
  statusText: string;
  thoughtText: string;
  music: MusicSuggestion;
  vibeLocale?: VibeLocale;
}
