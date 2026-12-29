import { useState, useEffect, useCallback } from "react";
import { chat } from "../lib/ai";

const STORAGE_KEY = "safari-chats";

export function useChat() {
  // Load saved chats from localStorage
  const [chats, setChats] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  // ID of currently opened chat (null = Welcome screen)
  const [activeChatId, setActiveChatId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Save to localStorage whenever chats change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  // Active chat object and messages
  const activeChat = chats.find((c) => c.id === activeChatId) || null;
  const messages = activeChat ? activeChat.messages : [];

  // Start a fresh chat screen (old chat stays saved in Recent Chats)
  const startNewChat = useCallback(() => {
    setActiveChatId(null);
    setError(null);
    setIsLoading(false);
  }, []);

  // Load a chat from Recent Chats
  const selectChat = useCallback((id) => {
    setActiveChatId(id);
    setError(null);
  }, []);

  // Delete a chat (optional future use)
  const deleteChat = useCallback((id) => {
    setChats((prev) => prev.filter((c) => c.id !== id));
    setActiveChatId((prev) => (prev === id ? null : prev));
  }, []);

  // Send message and save chat automatically
  const sendMessage = useCallback(
    async (content) => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

      setError(null);
      const userMessage = { role: "user", content: trimmed };

      let chatId = activeChatId;
      let historyForApi;

      if (!chatId) {
        // Create a brand new chat entry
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
        // Append to existing chat
        const existing = chats.find((c) => c.id === chatId);
        historyForApi = [...(existing?.messages || []), userMessage];

        setChats((prev) =>
          prev.map((c) =>
            c.id === chatId
              ? { ...c, messages: [...c.messages, userMessage] }
              : c,
          ),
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
              : c,
          ),
        );
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong.");
      } finally {
        setIsLoading(false);
      }
    },
    [activeChatId, chats, isLoading],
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
    deleteChat,
  };
}
