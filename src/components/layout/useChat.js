import { useState, useEffect, useCallback } from "react";
import { chat } from "../lib/ai";

// Key used to store all chats in browser localStorage
const STORAGE_KEY = "safari-chats";

export function useChat() {
  // Load saved chats from localStorage on startup
  const [chats, setChats] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  // ID of the chat currently open on screen (null = New Chat / Welcome screen)
  const [activeChatId, setActiveChatId] = useState(null);

  // Loading state while waiting for AI reply
  const [isLoading, setIsLoading] = useState(false);

  // Error message if API call fails
  const [error, setError] = useState(null);

  // Save chats to localStorage whenever the chats array changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  // Find the currently active chat object
  const activeChat = chats.find((c) => c.id === activeChatId) || null;

  // Messages of the active chat (empty array on Welcome screen)
  const messages = activeChat ? activeChat.messages : [];

  // Start a fresh chat: close the active one, return to Welcome screen
  const startNewChat = useCallback(() => {
    setActiveChatId(null);
    setError(null);
    setIsLoading(false);
  }, []);

  // Open an existing chat from the Recent Chats list
  const selectChat = useCallback((id) => {
    setActiveChatId(id);
    setError(null);
  }, []);

  // Send a message: creates a new chat if none is active, otherwise appends
  const sendMessage = useCallback(
  async (content) => {
    const trimmed = content.trim();
    if (!trimmed || isLoading) return;

    setError(null);
    const userMessage = { role: "user", content: trimmed };

    let chatId = activeChatId;
    let historyForApi;

    if (!chatId) {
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