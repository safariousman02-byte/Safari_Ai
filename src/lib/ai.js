import OpenAI from "openai";

export function getClient() {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) throw new Error("Missing VITE_GEMINI_API_KEY in .env");

  return new OpenAI({
    apiKey,
    baseURL: `${window.location.origin}/api/gemini/v1beta/openai/`,
    dangerouslyAllowBrowser: true,
    timeout: 15000, // 15s max
    maxRetries: 1,
  });
}

export async function chat(messages, provider = "gemini") {
  const client = getClient(provider);
  const res = await client.chat.completions.create({
    model: "gemini-3.5-flash-lite",
    messages,
  });
  return res.choices[0].message.content;
}