// Next.js API route for proxying OpenRouter requests to avoid CORS issues
export async function POST(req) {
  const { prompt, model, apiKey, systemPrompt } = await req.json();

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
      'X-Title': 'Prompt Optimizer',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ]
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    return new Response(JSON.stringify({ error: data.message || 'OpenRouter API request failed' }), { status: 500 });
  }
  return new Response(JSON.stringify(data), { status: 200 });
}
