const GEMINI_MODELS = [
  'gemini-flash-latest',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
] as const;

const MAX_RETRIES = 5;
const RETRY_BASE_MS = 2000;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGeminiModel(
  model: string,
  base64: string,
  prompt: string,
  key: string
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-goog-api-key': key,
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            { inlineData: { mimeType: 'image/jpeg', data: base64 } },
            { text: prompt },
          ],
        }],
        generationConfig: {
          responseMimeType: 'application/json',
        },
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      const msg = data?.error?.message || `Gemini ${res.status} (${model})`;
      lastError = new Error(msg);
      // Retry on transient errors (503 high demand, 429 rate limit)
      if ((res.status === 503 || res.status === 429) && attempt < MAX_RETRIES - 1) {
        const wait = RETRY_BASE_MS * Math.pow(2, attempt);
        console.error(`[gemini] ${model} attempt ${attempt + 1} failed (${res.status}), retry in ${wait}ms`);
        await sleep(wait);
        continue;
      }
      throw lastError;
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error(`Gemini returned empty response (${model})`);
    return text;
  }

  throw lastError ?? new Error(`Gemini failed after ${MAX_RETRIES} retries (${model})`);
}

export async function callGemini(base64: string, prompt: string): Promise<string> {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new Error('GEMINI_API_KEY is not set');

  let lastError: Error | null = null;
  for (const model of GEMINI_MODELS) {
    try {
      return await callGeminiModel(model, base64, prompt, key);
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      console.error(`[gemini] ${model} failed:`, lastError.message);
    }
  }

  throw lastError ?? new Error('All Gemini models failed');
}

export async function callHaiku(base64: string, prompt: string): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY?.trim();
  if (!key) throw new Error('ANTHROPIC_API_KEY is not set');

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: base64 } },
          { type: 'text', text: prompt },
        ],
      }],
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    const msg = data?.error?.message || `Haiku ${res.status}`;
    throw new Error(msg);
  }

  const text = data?.content?.[0]?.text;
  if (!text) throw new Error('Haiku returned empty response');
  return text;
}

export async function callAI(base64: string, prompt: string): Promise<string> {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();

  if (geminiKey) {
    try {
      return await callGemini(base64, prompt);
    } catch (geminiErr) {
      console.error('[callAI] Gemini failed:', geminiErr instanceof Error ? geminiErr.message : geminiErr);
      if (anthropicKey) {
        return await callHaiku(base64, prompt);
      }
      throw geminiErr;
    }
  }

  if (anthropicKey) {
    return await callHaiku(base64, prompt);
  }

  throw new Error('No AI API keys configured');
}
