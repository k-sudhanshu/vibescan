import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/services/ai/providers';
import { getAnalysisPrompt } from '@/services/ai/prompt';
import { buildTemplateResponse } from '@/services/ai/templates';
import { MoodTag } from '@/types';

const VALID_MOODS: MoodTag[] = ['vibrant', 'moody', 'dramatic', 'neutral'];

function normalizeMood(mood: unknown): MoodTag {
  return VALID_MOODS.includes(mood as MoodTag) ? (mood as MoodTag) : 'neutral';
}

export async function POST(req: NextRequest) {
  try {
    const { base64, mood: rawMood } = await req.json();
    if (!base64) return NextResponse.json({ error: 'No image' }, { status: 400 });

    const mood = normalizeMood(rawMood);
    const prompt = getAnalysisPrompt();

    try {
      const result = await callAI(base64, prompt);
      return NextResponse.json({ result, source: 'ai' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'AI failed';
      console.error('[analyze]', message);
      return NextResponse.json({
        result: buildTemplateResponse(mood),
        source: 'template',
        message,
      });
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Analysis failed';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
