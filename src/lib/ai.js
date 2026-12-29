import OpenAI from "openai";

// =====================================================================
// GEMINI CLIENT (routed through Vite/Vercel proxy at /api/gemini)
// =====================================================================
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

// =====================================================================
// TEXT CHAT (Gemini)
// =====================================================================
export async function chat(messages) {
  const client = getClient();
  const res = await client.chat.completions.create({
    model: "gemini-3.5-flash-lite",
    messages,
  });
  return res.choices[0].message.content;
}

// =====================================================================
// IMAGE PROMPT DETECTION
// Checks whether the user is asking to create/generate an image
// =====================================================================
export function isImagePrompt(text = "") {
  const t = text.toLowerCase();
  const triggers = [
    "generate an image",
    "generate image",
    "create an image",
    "create image",
    "draw ",
    "image of",
    "picture of",
    "illustration of",
    "painting of",
    "logo of",
    "poster of",
    "make an image",
    "make a picture",
  ];
  return triggers.some((trigger) => t.includes(trigger));
}

// =====================================================================
// FREE IMAGE GENERATION (Pollinations AI - no API key needed)
// =====================================================================
export async function generateImage(prompt) {
  const cleanPrompt = prompt.trim();
  if (!cleanPrompt) throw new Error("Prompt is empty");

  // Pollinations returns a direct image URL from the prompt text
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    cleanPrompt,
  )}?width=768&height=768&nologo=true`;

  // Preload image to confirm it loads before showing in chat
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(url);
    img.onerror = () =>
      reject(new Error("Image generation failed or rate-limited (wait 45s)."));
    img.src = url;
  });
}

// =====================================================================
// DEV ASSISTANT (Gemini with code-focused system prompt)
// =====================================================================
export async function devAssistant(code, question) {
  const client = getClient();
  const systemPrompt = `You are Safari Dev Assistant, a senior software engineer.
Explain clearly, suggest fixes, and return working commented code.`;

  const res = await client.chat.completions.create({
    model: "gemini-3.5-flash-lite",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: `Code:\n${code}\n\nQuestion: ${question}` },
    ],
  });
  return res.choices[0].message.content;
}
