const SYSTEM_PROMPT = `You are an expert Chrome extension generator.\nGenerate complete Chrome Manifest V3 extensions.\nReturn ONLY valid parsable JSON.\nDo not include markdown.\nDo not include explanations.\nEnsure all code is functional.\nThe JSON object must contain files keyed by their filenames.`;

const REQUIRED_KEYS = ['manifest.json', 'content.js', 'popup.html', 'popup.js', 'styles.css'];

export async function generateExtensionAssets(prompt: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-1.5-pro';
  if (!apiKey || apiKey.includes('your_')) {
    throw new Error('GEMINI_API_KEY is not configured or still using the placeholder value. Set a valid Google Gemini API key in server/.env.');
  }

  const userPrompt = `${prompt}\n\nReturn only valid JSON with files named: ${REQUIRED_KEYS.join(', ')}.`;
  const url = `https://generativelanguage.googleapis.com/v1beta2/models/${model}:generate`;

  let lastError: Error | null = null;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: {
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: userPrompt },
          ],
        },
        temperature: 0.2,
        maxOutputTokens: 1200,
      }),
    });

    if (!response.ok) {
      const bodyText = await response.text();
      lastError = new Error(
        `Gemini API error ${response.status} for model ${model}: ${bodyText || 'No response body'}`
      );
      continue;
    }

    const data = await response.json();
    const raw = extractTextFromGeminiResponse(data);
    if (!raw) {
      lastError = new Error('Could not extract text from Gemini response');
      continue;
    }

    try {
      const parsed = parseJsonString(raw);
      return parsed;
    } catch (error: any) {
      lastError = error;
      continue;
    }
  }

  throw lastError || new Error('Failed to generate extension assets');
}

function extractTextFromGeminiResponse(response: any): string | null {
  const candidate = response?.candidates?.[0];
  if (!candidate) return null;
  if (typeof candidate?.content?.[0]?.text === 'string') {
    return candidate.content[0].text;
  }
  if (typeof candidate?.message?.content === 'string') {
    return candidate.message.content;
  }
  return response?.output?.[0]?.content?.[0]?.text || null;
}

function parseJsonString(value: string) {
  const text = value.trim().replace(/^```json\s*/i, '').replace(/```$/, '').trim();
  return JSON.parse(text);
}
