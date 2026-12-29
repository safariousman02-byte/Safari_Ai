import { useState, useCallback } from "react";
import { chat, generateImage, isImagePrompt, devAssistant } from "../lib/ai";

const RECENTS_KEY = "safari-recents";

// Date/time label for Recent Chats
function getDateTimeLabel() {
  const now = new Date();
  const date = now.toLocaleDateString([], { month: "short", day: "numeric" });
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${date} · ${time}`;
}

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [recents, setRecents] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RECENTS_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(
    async (content, forcedMode = "auto") => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

      setError(null);
      const userMessage = { role: "user", content: trimmed };
      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);

      // Auto-detect mode if not forced
      let mode = forcedMode;
      if (mode === "auto" || mode === "chat") {
        mode = isImagePrompt(trimmed) ? "image" : "chat";
      }

      // Save to Recent Chats
      const recentItem = {
        id:
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        title: trimmed.slice(0, 34) + (trimmed.length > 34 ? "..." : ""),
        time: getDateTimeLabel(),
        prompt: trimmed,
        mode,
      };
      setRecents((prev) => {
        const updated = [recentItem, ...prev].slice(0, 15);
        try {
          localStorage.setItem(RECENTS_KEY, JSON.stringify(updated));
        } catch {}
        return updated;
      });

      setIsLoading(true);
      try {
        if (mode === "image") {
          // Generate image via Pollinations
          const imageUrl = await generateImage(trimmed);
          setMessages((prev) => [
            ...prev,
            { role: "assistant", type: "image", content: imageUrl },
          ]);
        } else if (mode === "dev") {
          const reply = await devAssistant("", trimmed);
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: reply },
          ]);
        } else {
          // Normal text chat
          const reply = await chat(nextMessages);
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: reply },
          ]);
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong.");
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading],
  );

  return { messages, recents, isLoading, error, sendMessage };
}
