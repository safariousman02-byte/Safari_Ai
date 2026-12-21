import { useState, useEffect, useRef } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useChat } from "../../hooks/useChat";
import {
  Sparkles, Plus, Wrench, Brain, Mic, ArrowUp, ArrowUpRight,
  Image, Video, Code2, Loader2,
} from "lucide-react";

// Bottom feature cards shown on welcome screen
const tools = [
  { title: "Image Generator", desc: "Turn ideas into stunning visuals in seconds.", icon: Image },
  { title: "Video Generator", desc: "Create cinematic videos from simple prompts.", icon: Video },
  { title: "Dev Assistant", desc: "Accelerate development with intelligent assistance.", icon: Code2 },
];

export default function MainLayout() {
  const [input, setInput] = useState("");
  const inputRef = useRef(null);

  const {
    chats, activeChatId, messages, isLoading, error,
    sendMessage, startNewChat, selectChat,
  } = useChat();

  // Persist sidebar open state
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    const saved = localStorage.getItem("safari-sidebar-open");
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem("safari-sidebar-open", JSON.stringify(isSidebarOpen));
  }, [isSidebarOpen]);

  const toggleSidebar = () => setIsSidebarOpen((p) => !p);

  // Send prompt
  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput("");
  };

  // Start fresh chat
  const handleNewChat = () => {
    startNewChat();
    setInput("");
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  return (
    <div className="flex h-screen w-screen bg-[#030304] text-white overflow-hidden p-2">
      <div className="flex w-full h-full rounded-2xl overflow-hidden border border-orange-500/15 bg-[#070709] shadow-2xl">
        <Sidebar
          isOpen={isSidebarOpen}
          onToggle={toggleSidebar}
          chats={chats}
          activeChatId={activeChatId}
          onSelectChat={selectChat}
          onNewChat={handleNewChat}
        />

        <main className="flex-1 min-w-0 flex flex-col relative overflow-hidden bg-[#050507]">
          {/* Animated deep-black + orange/gold glow background */}
          <div className="absolute inset-0 pointer-events-none animate-bg-gradient opacity-65" />

          <div className="relative z-10 flex-1 flex flex-col min-h-0">
            <Topbar
              isSidebarOpen={isSidebarOpen}
              onToggleSidebar={toggleSidebar}
              onNewChat={handleNewChat}
            />

            {/* Scrollable central column with custom styled scrollbar */}
<div className="flex-1 flex flex-col items-center justify-start px-8 max-w-4xl mx-auto w-full overflow-y-auto main-scrollbar">
              {messages.length === 0 ? (
                /* Welcome Hero */
                <div className="flex flex-col items-center my-auto mb-8">
                  <img
                    src="/public/Gemini_Generated_Image.png"
                    alt="Safari Logo"
                    className="w-16 h-16 object-contain mb-4 drop-shadow-[0_0_25px_rgba(245,158,11,0.45)]"
                  />
                  <p className="text-2xs font-semibold tracking-[0.25em] text-amber-300/80 uppercase mb-2">
                    Welcome Back
                  </p>
                  <h1 className="text-2xl md:text-3xl font-semibold text-white">
                    Bring your ideas to life today
                  </h1>
                </div>
              ) : (
                /* Chat Messages */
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

              {/* Prompt Input with Warm Moving Border */}
              <div className="w-full rounded-2xl p-[1.5px] mb-6 sticky bottom-6 animate-border-gradient bg-[linear-gradient(90deg,#f59e0b,#ea580c,#fbbf24,#f59e0b)] shadow-[0_0_25px_rgba(245,158,11,0.25)]">
                <form
                  onSubmit={handleSubmit}
                  className="w-full rounded-[15px] bg-[#08080a]/95 p-4 backdrop-blur-md"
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
                      <button type="button" className="p-2 rounded-lg bg-white/5 hover:bg-amber-500/20 text-slate-300 transition">
                        <Plus className="w-4 h-4" />
                      </button>
                      <button type="button" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-amber-500/20 text-xs text-slate-300 transition">
                        <Wrench className="w-3.5 h-3.5" /> Tools
                      </button>
                      <button type="button" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-amber-500/20 text-xs text-slate-300 transition">
                        <Brain className="w-3.5 h-3.5" /> Deep Think
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button type="button" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/5 text-xs text-slate-300 transition">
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

              {/* Feature Cards */}
              {messages.length === 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-4">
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
        </main>
      </div>
    </div>
  );
}