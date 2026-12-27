import { useState, useEffect, useRef } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useChat } from "../../hooks/useChat";
import {
  Sparkles, Plus, Wrench, Brain, Mic, ArrowUp, ArrowUpRight,
  Image, Video, Code2, Loader2,
} from "lucide-react";
import PlusMenu from "../ui/PlusMenu";

// Array of rotating welcome texts
const welcomeTexts = [
  "Hi. What can I do for you?",
  "What shall we create today?",
  "What's on your mind?",
  "Bring your ideas to life.",
  "Ready to explore?",
];

// Feature cards shown on the welcome screen
const tools = [
  { title: "Image Generator", desc: "Turn ideas into stunning visuals in seconds.", icon: Image },
  { title: "Video Generator", desc: "Create cinematic videos from simple prompts.", icon: Video },
  { title: "Dev Assistant", desc: "Accelerate development with intelligent assistance.", icon: Code2 },
];

export default function MainLayout() {
  const [input, setInput] = useState("");
  const inputRef = useRef(null);

  // Pick a random welcome text on mount
  const [welcomeText, setWelcomeText] = useState(
    () => welcomeTexts[Math.floor(Math.random() * welcomeTexts.length)]
  );

  // Chat state from hook
  const {
    chats, activeChatId, messages, isLoading, error,
    sendMessage, startNewChat, selectChat,
  } = useChat();

  // Persist sidebar open/close state
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    const saved = localStorage.getItem("safari-sidebar-open");
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem("safari-sidebar-open", JSON.stringify(isSidebarOpen));
  }, [isSidebarOpen]);

  const toggleSidebar = () => setIsSidebarOpen((p) => !p);

  // Rotate welcome text avoiding the same phrase twice
  const pickNewWelcomeText = () => {
    let next = welcomeText;
    while (next === welcomeText) {
      next = welcomeTexts[Math.floor(Math.random() * welcomeTexts.length)];
    }
    setWelcomeText(next);
  };

  // Submit message
  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput("");
  };

  // New Chat: close current chat, clear input, focus input, rotate welcome text
  const handleNewChat = () => {
    startNewChat();
    setInput("");
    pickNewWelcomeText();
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  // Helper boolean: true when user is on Welcome / New Chat screen
  const isWelcome = messages.length === 0;

  return (
    <div className="flex h-screen w-screen bg-[#030304] text-white overflow-hidden p-2">
      <div className="flex w-full h-full rounded-2xl overflow-hidden border border-orange-500/15 bg-[#070709] shadow-2xl">
        {/* Left Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onToggle={toggleSidebar}
          chats={chats}
          activeChatId={activeChatId}
          onSelectChat={selectChat}
          onNewChat={handleNewChat}
        />

        {/* Main Area */}
        <main className="flex-1 min-w-0 flex flex-col relative overflow-hidden bg-[#050507]">
          {/* Animated deep-black + orange/gold glow background */}
          <div className="absolute inset-0 pointer-events-none animate-bg-gradient opacity-65" />

          {/* Foreground content wrapper */}
          <div className="relative z-10 flex-1 flex flex-col min-h-0">
            <Topbar
              isSidebarOpen={isSidebarOpen}
              onToggleSidebar={toggleSidebar}
              onNewChat={handleNewChat}
            />

            {/* Scrollable content area */}
            <div className="flex-1 flex flex-col items-center px-8 max-w-4xl mx-auto w-full overflow-y-auto main-scrollbar">
              {/* Chat Messages (only when active chat has messages) */}
              {!isWelcome && (
                <div className="w-full space-y-4 py-6">
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-2xl text-sm leading-relaxed backdrop-blur-md ${
                        m.role === "user"
                          ? "bg-[#1c140b]/90 text-white border border-amber-500/25 self-end ml-auto max-w-[80%]"
                          : "bg-[#0e0d0c]/90 border border-white/10 text-slate-200"
                      }`}
                    >
                      {m.content}
                    </div>
                  ))}

                  {isLoading && (
                    <div className="flex items-center gap-2 text-xs text-amber-300/80">
                      <Loader2 className="w-4 h-4 animate-spin" /> Thinking...
                    </div>
                  )}

                  {error && (
                    <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                      {error}
                    </div>
                  )}
                </div>
              )}

              {/* CENTER WRAPPER: centers logo + title + input on Welcome, pushes input down on Chat */}
              <div
                className={`w-full flex flex-col items-center transition-all duration-500 ease-in-out ${
                  isWelcome ? "my-auto" : "mt-auto pt-4 pb-4"
                }`}
              >
                {/* Welcome Hero (Logo + Title) only visible when empty */}
                {isWelcome && (
                  <div className="flex flex-col items-center text-center mb-8">
                    <img
                      src="/Gemini_Generated_Image.png"
                      alt="Safari Logo"
                      className="w-16 h-16 object-contain mb-4 drop-shadow-[0_0_25px_rgba(245,158,11,0.55)]"
                    />
                    <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                      {welcomeText}
                    </h1>
                  </div>
                )}

                {/* Prompt Input Box with animated warm border */}
                <div className="w-full rounded-2xl p-[1.5px] animate-border-gradient  shadow-[0_0_25px_rgba(245,158,11,0.25)]">
                  <form
                    onSubmit={handleSubmit}
                    className="w-full rounded-[15px] bg-[#08080a]/55 p-4 backdrop-blur-xl"
                  >
                    <div className="flex items-center gap-2 text-slate-400 mb-6">
                      <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                      <input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask me anything..."
                        disabled={isLoading}
                        className="bg-transparent w-full outline-none text-sm text-white placeholder:text-slate-500"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        
                        <PlusMenu
                          onUploadFile={() => console.log("Upload file clicked")}
                          onOpenWebcam={() => console.log("Webcam clicked")}
                          onOpenCanvas={() => console.log("Canvas clicked")}
                          onUseTemplate={() => console.log("Template clicked")}
                        />
                        
                        <button
                          type="button"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-amber-500/20 text-xs text-slate-300 transition"
                        >
                          <Wrench className="w-3.5 h-3.5" /> Tools
                        </button>
                        <button
                          type="button"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-amber-500/20 text-xs text-slate-300 transition"
                        >
                          <Brain className="w-3.5 h-3.5" /> Deep Think
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/5 text-xs text-slate-300 transition"
                        >
                          <Mic className="w-3.5 h-3.5" /> Voice
                        </button>
                        <button
                          type="submit"
                          disabled={isLoading || !input.trim()}
                          className="p-2 rounded-full bg-amber-400 text-black hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </form>
                </div>

                {/* Feature Cards under Input on Welcome screen */}
                {isWelcome && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-6">
                    {tools.map(({ title, desc, icon: Icon }) => (
                      <div
                        key={title}
                        className="group p-4 rounded-2xl bg-[#0b0a09]/80 border border-white/10 hover:border-amber-500/40 hover:bg-[#16110b]/90 transition cursor-pointer relative backdrop-blur-md"
                      >
                        <div className="flex items-center justify-between mb-6">
                          <div className="p-2 rounded-lg bg-amber-500/10">
                            <Icon className="w-4 h-4 text-amber-400" />
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition" />
                        </div>
                        <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}