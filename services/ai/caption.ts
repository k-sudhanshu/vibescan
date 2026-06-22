import { Caption, MoodTag, AnalysisResult, VibeLocale } from '@/types';
import {
  getFallbackCaptions,
  getFallbackHashtags,
  getFallbackStrategy,
  getFallbackExtra,
} from './templates';

export async function parseAIResponse(
  text: string,
  mood: MoodTag
): Promise<Partial<AnalysisResult>> {
  try {
    const clean = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);

    const captions: Caption[] = (parsed.captions || []).map(
      (c: { tone: string; text: string }, i: number) => ({
        id: String(i + 1),
        tone: c.tone,
        text: c.text,
      })
    );

    return {
      vibeReport: parsed.vibeReport || 'A beautifully composed moment worth sharing.',
      captions: captions.length === 5 ? captions : getFallbackCaptions(mood),
      recommendedCaptionIndex: parsed.recommendedIndex ?? 0,
      hashtags: parsed.hashtags || getFallbackHashtags(mood),
      strategy: parsed.strategy || getFallbackStrategy(mood),
      storyText: parsed.storyText || getFallbackExtra(mood).storyText,
      statusText: parsed.statusText || getFallbackExtra(mood).statusText,
      thoughtText: parsed.thoughtText || getFallbackExtra(mood).thoughtText,
      vibeLocale: parsed.vibeLocale === 'india' ? 'india' : 'global',
    };
  } catch {
    return {
      vibeReport: 'A captivating image that stops the scroll.',
      captions: getFallbackCaptions(mood),
      recommendedCaptionIndex: 0,
      hashtags: getFallbackHashtags(mood),
      strategy: getFallbackStrategy(mood),
      ...getFallbackExtra(mood),
    };
  }
}
