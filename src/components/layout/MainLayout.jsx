import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useChat } from "../../hooks/useChat";
import {
  Sparkles, Plus, Wrench, Brain, Mic, ArrowUp, ArrowUpRight,
  Image, Video, Code2, Loader2, PanelLeftOpen,
} from "lucide-react";

const tools = [
  { title: "Image Generator", desc: "Turn ideas into stunning visuals in seconds.", icon: Image },
  { title: "Video Generator", desc: "Create cinematic videos from simple prompts.", icon: Video },
  { title: "Dev Assistant", desc: "Accelerate development with intelligent assistance.", icon: Code2 },
];

export default function MainLayout() {
  const [input, setInput] = useState("");
  const { messages, isLoading, error, sendMessage } = useChat();

  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    const saved = localStorage.getItem("safari-sidebar-open");
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem("safari-sidebar-open", JSON.stringify(isSidebarOpen));
  }, [isSidebarOpen]);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput("");
  };

  return (
    <div className="flex h-screen w-screen bg-[#070a0f] text-white overflow-hidden p-2">
      
      <div className="flex w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-[#0b0f14] shadow-2xl">
        <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />
        

        <main className="flex-1 min-w-0 flex flex-col relative bg-gradient-to-b from-[#101923] via-[#0b0f14] to-[#0b0f14]">
          <Topbar isSidebarOpen={isSidebarOpen} onToggleSidebar={toggleSidebar} />

          <div className="flex-1 flex flex-col items-center justify-center px-8 max-w-4xl mx-auto w-full overflow-y-auto">
            {messages.length === 0 ? (
              <>
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-emerald-400 shadow-[0_0_40px_rgba(34,211,238,0.5)] mb-4" />
                <p className="text-xs tracking-[0.25em] text-slate-400 uppercase mb-2">
                  Welcome Back
                </p>
                <h1 className="text-2xl md:text-3xl font-semibold text-white mb-8">
                  Bring your ideas to life today
                </h1>
              </>
            ) : (
              <div className="w-full space-y-4 py-6">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-white/10 text-white self-end ml-auto max-w-[80%]"
                        : "bg-white/[0.03] border border-white/10 text-slate-200"
                    }`}
                  >
                    {m.content}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-center gap-2 text-xs text-slate-400">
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

            <form
              onSubmit={handleSubmit}
              className="w-full rounded-2xl bg-white/[0.03] border border-white/10 p-4 backdrop-blur-md mb-6 sticky bottom-6"
            >
              <div className="flex items-center gap-2 text-slate-400 mb-6">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  disabled={isLoading}
                  className="bg-transparent w-full outline-none text-sm text-white placeholder:text-slate-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button type="button" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300">
                    <Plus className="w-4 h-4" />
                  </button>
                  <button type="button" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300">
                    <Wrench className="w-3.5 h-3.5" /> Tools
                  </button>
                  <button type="button" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300">
                    <Brain className="w-3.5 h-3.5" /> Deep Think
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button type="button" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/5 text-xs text-slate-300">
                    <Mic className="w-3.5 h-3.5" /> Voice
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="p-2 rounded-full bg-white text-black hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </form>

            {messages.length === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {tools.map(({ title, desc, icon: Icon }) => (
                  <div
                    key={title}
                    className="group p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/30 hover:bg-white/[0.05] transition cursor-pointer relative"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-2 rounded-lg bg-white/5">
                        <Icon className="w-4 h-4 text-slate-300" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition" />
                    </div>
                    <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}