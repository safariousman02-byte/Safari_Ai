import { useState, useEffect, useCallback } from "react";
import { chat } from "../lib/ai";

const STORAGE_KEY = "safari-chats";

export function useChat() {
  const [chats, setChats] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [activeChatId, setActiveChatId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  // Find current chat; if none, messages is empty array
  const activeChat = chats.find((c) => c.id === activeChatId) || null;
  const messages = activeChat ? activeChat.messages : [];

  // Close current chat and return to fresh screen
  const startNewChat = useCallback(() => {
    setActiveChatId(null);
    setError(null);
    setIsLoading(false);
  }, []);

  // Open an existing chat from Recent Chats
  const selectChat = useCallback((id) => {
    setActiveChatId(id);
    setError(null);
  }, []);

  const sendMessage = useCallback(
    async (content) => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

      setError(null);
      const userMessage = { role: "user", content: trimmed };

      let chatId = activeChatId;
      let historyForApi;

      if (!chatId) {
        // No active chat -> create a new one
        chatId = crypto.randomUUID();
        const newChat = {
          id: chatId,
          title: trimmed.slice(0, 32) + (trimmed.length > 32 ? "..." : ""),
          time: "Just now",
          messages: [userMessage],
        };
        setChats((prev) => [newChat, ...prev]);
        setActiveChatId(chatId);
        historyForApi = [userMessage];
      } else {
        // Append to currently active chat
        const existing = chats.find((c) => c.id === chatId);
        historyForApi = [...(existing?.messages || []), userMessage];

        setChats((prev) =>
          prev.map((c) =>
            c.id === chatId
              ? { ...c, messages: [...c.messages, userMessage] }
              : c
          )
        );
      }

      setIsLoading(true);
      try {
        const reply = await chat(historyForApi);
        const assistantMessage = { role: "assistant", content: reply };

        setChats((prev) =>
          prev.map((c) =>
            c.id === chatId
              ? { ...c, messages: [...c.messages, assistantMessage] }
              : c
          )
        );
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong.");
      } finally {
        setIsLoading(false);
      }
    },
    [activeChatId, chats, isLoading]
  );

  return {
    chats,
    activeChatId,
    messages,
    isLoading,
    error,
    sendMessage,
    startNewChat,
    selectChat,
  };
}