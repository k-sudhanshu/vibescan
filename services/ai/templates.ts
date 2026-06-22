import { Caption, CaptionTone, InstaStrategy, MoodTag } from '@/types';

const CAPTIONS: Record<MoodTag, Record<CaptionTone, string>> = {
  vibrant: {
    aesthetic: 'Golden hour never looked this good ✨',
    casual: 'This one just hit different 🌟',
    bold: 'Unapologetically vibrant. No filter needed. ⚡',
    funny: 'My camera: doing the Lord\'s work 😂✨',
    professional: 'Capturing the energy of a perfect moment.',
  },
  moody: {
    aesthetic: 'Lost in the in-between 🌫️',
    casual: 'The vibe was immaculate 🖤',
    bold: 'Darkness has its own kind of beauty. 🌑',
    funny: 'My personality in photo form 😅🖤',
    professional: 'A study in contrast and quiet intensity.',
  },
  dramatic: {
    aesthetic: 'Every frame tells a story ◈',
    casual: 'Okay but the drama in this shot tho 👀',
    bold: 'This is what peak composition looks like. 🔥',
    funny: 'Me: just take a normal photo. Camera: no. 💀',
    professional: 'Bold composition. Stronger statement.',
  },
  neutral: {
    aesthetic: 'Simplicity is the ultimate sophistication 🤍',
    casual: 'Just a calm day, a good shot 📷',
    bold: 'Clean. Minimal. Powerful. 🤍',
    funny: 'Finally a photo where I look somewhat normal 😅',
    professional: 'Understated elegance speaks volumes.',
  },
};

const HASHTAGS: Record<MoodTag, string[]> = {
  vibrant: ['goldenhour', 'vibes', 'aesthetic', 'photography', 'mood', 'colorful', 'explore', 'instagood'],
  moody: ['moodyphotography', 'darkaesthetic', 'moody', 'bnw', 'filmaesthetic', 'artsy', 'dreamy', 'visualart'],
  dramatic: ['dramaticlight', 'portrait', 'cinematic', 'composition', 'photography', 'shadows', 'editorial', 'intense'],
  neutral: ['minimal', 'cleanaesthetic', 'neutral', 'simplicity', 'calm', 'photography', 'lifestyle', 'everyday'],
};

const STRATEGY: Record<MoodTag, InstaStrategy> = {
  vibrant: {
    feed: 'Post between 11am–1pm for peak engagement. Use a warm preset to enhance the existing tones.',
    story: 'Add a "rate this vibe ✨" poll sticker to boost interaction.',
    reel: 'Pair with an upbeat trending audio and showcase before/after edits in 15 seconds.',
  },
  moody: {
    feed: 'Lower highlights and boost shadows slightly. Post in the evening when the moody crowd is active.',
    story: 'Use the "This or That" sticker: light vs dark aesthetic.',
    reel: 'Create a slow-motion atmospheric reel with a lo-fi or indie soundtrack.',
  },
  dramatic: {
    feed: 'Crop tight for maximum impact. Add contrast in editing. Post mid-week for best reach.',
    story: 'Use a cinematic black bar overlay to amplify the drama.',
    reel: 'Zoom-in reveal effect with a dramatic audio drop — under 10 seconds.',
  },
  neutral: {
    feed: 'Keep caption minimal — let the image breathe. Pair with a muted, cohesive grid.',
    story: 'Share with a "swipe up for more minimalist content" CTA.',
    reel: 'Ambient sound only — let the visuals tell the story in a peaceful 8-second loop.',
  },
};

const EXTRA: Record<MoodTag, { storyText: string; statusText: string; thoughtText: string }> = {
  vibrant: {
    storyText: 'The energy was just different today ✨',
    statusText: 'Living in full color 🌈',
    thoughtText: 'Some moments are meant to be felt, not explained.',
  },
  moody: {
    storyText: 'Lost in thought, found in feeling 🌫️',
    statusText: 'In my feelings and that\'s okay 🖤',
    thoughtText: 'The quiet ones carry the deepest stories.',
  },
  dramatic: {
    storyText: 'No context needed — the frame speaks 🔥',
    statusText: 'Main character energy, always 🎬',
    thoughtText: 'Life is too short for ordinary moments.',
  },
  neutral: {
    storyText: 'Finding beauty in the everyday 🤍',
    statusText: 'Peace is the new flex 🌿',
    thoughtText: 'In simplicity, we find what truly matters.',
  },
};

export function getFallbackCaptions(mood: MoodTag): Caption[] {
  return Object.entries(CAPTIONS[mood]).map(([tone, text], i) => ({
    id: String(i + 1),
    tone: tone as CaptionTone,
    text,
  }));
}

export function getFallbackHashtags(mood: MoodTag): string[] {
  return HASHTAGS[mood];
}

export function getFallbackStrategy(mood: MoodTag): InstaStrategy {
  return STRATEGY[mood];
}

export function getFallbackExtra(mood: MoodTag) {
  return EXTRA[mood];
}

/** JSON string matching the AI response shape — used when providers are unavailable. */
export function buildTemplateResponse(mood: MoodTag): string {
  const captions = getFallbackCaptions(mood);
  const extra = getFallbackExtra(mood);

  return JSON.stringify({
    vibeReport: 'A captivating image that stops the scroll.',
    captions: captions.map(({ tone, text }) => ({ tone, text })),
    recommendedIndex: 0,
    hashtags: getFallbackHashtags(mood),
    strategy: getFallbackStrategy(mood),
    storyText: extra.storyText,
    statusText: extra.statusText,
    thoughtText: extra.thoughtText,
    mood,
    vibeLocale: 'global',
  });
}
