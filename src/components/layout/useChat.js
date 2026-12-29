import { useState, useCallback } from "react";
import { chat, generateImage, isImagePrompt, devAssistant } from "../lib/ai";

// LocalStorage key for recent prompt summaries
const RECENTS_KEY = "safari-recents";

// Builds "Dec 29 · 10:42 PM" style date/time label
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
  // Current conversation messages
  const [messages, setMessages] = useState([]);

  // Recent prompts saved in localStorage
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

  // Send prompt: auto-detects image vs chat unless a mode is forced
  const sendMessage = useCallback(
    async (content, forcedMode = "auto") => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

      setError(null);

      // Add user message to screen
      const userMessage = { role: "user", content: trimmed };
      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);

      // Detect mode:
      // "auto" -> check if prompt asks for an image
      let mode = forcedMode;
      if (mode === "auto" || mode === "chat") {
        mode = isImagePrompt(trimmed) ? "image" : "chat";
      }

      // Save summary to Recent Chats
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
        // ---- IMAGE MODE ----
        if (mode === "image") {
          const imageUrl = await generateImage(trimmed);
          setMessages((prev) => [
            ...prev,
            { role: "assistant", type: "image", content: imageUrl },
          ]);
        }
        // ---- DEV ASSISTANT MODE ----
        else if (mode === "dev") {
          const reply = await devAssistant("", trimmed);
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: reply },
          ]);
        }
        // ---- NORMAL CHAT MODE ----
        else {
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
