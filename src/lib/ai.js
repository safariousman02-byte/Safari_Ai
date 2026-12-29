import OpenAI from "openai";

// Get OpenAI-compatible client pointing to our Vite proxy
export function getClient() {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) throw new Error("Missing VITE_GEMINI_API_KEY in .env");

  return new OpenAI({
    apiKey,
    baseURL: `${window.location.origin}/api/gemini/v1beta/openai/`,
    dangerouslyAllowBrowser: true,
    timeout: 30000,
    maxRetries: 1,
  });
}

// Standard text chat
export async function chat(messages) {
  const client = getClient();
  const res = await client.chat.completions.create({
    model: "gemini-3.5-flash-lite",
    messages,
  });
  return res.choices[0].message.content;
}

// ================= IMAGE GENERATOR =================
// Uses Gemini image model via OpenAI-compatible endpoint
export async function generateImage(prompt) {
  const client = getClient();
  const res = await client.images.generate({
    model: "gemini-2.5-flash-image", // or "imagen-3.0-generate-002" if enabled
    prompt,
    n: 1,
    size: "1024x1024",
    response_format: "b64_json",
  });

  // Return data URL usable in <img src="..." />
  const b64 = res.data?.[0]?.b64_json;
  if (!b64) throw new Error("No image returned from API");
  return `data:image/png;base64,${b64}`;
}

// ================= VIDEO GENERATOR =================
// Gemini video generation is async; we request a storyboard + scene prompts
export async function generateVideo(prompt) {
  const client = getClient();
  const systemPrompt = `
You are a cinematic video planner.
Given the user idea, return a JSON object with:
{
  "title": "short title",
  "scenes": [
    { "duration": "3s", "description": "scene visual + camera movement" }
  ]
}
Return ONLY valid JSON.`;

  const res = await client.chat.completions.create({
    model: "gemini-3.5-flash-lite",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: prompt },
    ],
  });

  const raw = res.choices[0].message.content;
  // Clean markdown fences if present
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

// ================= DEV ASSISTANT =================
export async function devAssistant(code, question) {
  const client = getClient();
  const systemPrompt = `
You are Safari Dev Assistant, a senior software engineer.
- Explain code clearly.
- Suggest fixes and improvements.
- Return working, commented code snippets.`;

  const res = await client.chat.completions.create({
    model: "gemini-3.5-flash-lite",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: `Code:\n${code}\n\nQuestion: ${question}` },
    ],
  });

  return res.choices[0].message.content;
}
