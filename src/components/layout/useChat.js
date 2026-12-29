import { useState, useCallback } from "react";
import { chat } from "../lib/ai";

// LocalStorage key for recent prompt summaries
const RECENTS_KEY = "safari-recents";

// Formats current date + time for the Recent Chats subtitle
function getDateTimeLabel() {
  const now = new Date();
  const date = now.toLocaleDateString([], { month: "short", day: "numeric" });
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return `${date} · ${time}`;
}

export function useChat() {
  // Current conversation messages (shown on screen)
  const [messages, setMessages] = useState([]);

  // Recent prompt summaries saved in localStorage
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

  // Send message + save prompt summary to Recent Chats
  const sendMessage = useCallback(
    async (content) => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

      setError(null);
      const userMessage = { role: "user", content: trimmed };
      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);

      // Save summary in Recents (title + date/time)
      const recentItem = {
        id: crypto.randomUUID(),
        title: trimmed.slice(0, 34) + (trimmed.length > 34 ? "..." : ""),
        time: getDateTimeLabel(),
        prompt: trimmed,
      };

      setRecents((prev) => {
        const updated = [recentItem, ...prev].slice(0, 15);
        localStorage.setItem(RECENTS_KEY, JSON.stringify(updated));
        return updated;
      });

      // Call AI
      setIsLoading(true);
      try {
        const reply = await chat(nextMessages);
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong.");
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading]
  );

  return {
    messages,
    recents,
    isLoading,
    error,
    sendMessage,
  };
}