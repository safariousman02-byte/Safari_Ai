import { useState } from "react";
import {
  Search,
  MessageSquarePlus,
  Image,
  Video,
  Code2,
  LayoutGrid,
  FolderKanban,
  ArrowUpCircle,
  PanelLeftClose,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const features = [
  { name: "Images", icon: Image },
  { name: "Videos", icon: Video },
  { name: "Codex", icon: Code2 },
  { name: "Apps", icon: LayoutGrid },
  { name: "Projects", icon: FolderKanban },
];

export default function Sidebar({
  isOpen,
  onToggle,
  chats = [],
  activeChatId,
  onSelectChat,
  onNewChat,
}) {
  const [openFeatures, setOpenFeatures] = useState(false);
  const [openRecent, setOpenRecent] = useState(false);

  return (
    <aside
      className={`h-full text-slate-300 transition-all duration-300 overflow-hidden shrink-0
        /* Deep black to warm dark-amber sidebar gradient */
        bg-gradient-to-b from-[#08080a] via-[#0c0a08] to-[#1a1107]
        border-r border-orange-500/15
        ${isOpen ? "w-64" : "w-0 border-r-0"}`}
    >
      <div className="w-64 h-full flex flex-col p-4">
        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between mb-4">
          {/* Brand Logo + Name */}
          <div className="flex items-center gap-2">
            <img
              src="/public/Gemini_Generated_Image.png"
              alt="Safari Logo"
              className="w-7 h-7 object-contain"
            />
            <span className="font-semibold text-white tracking-wide">Safari</span>
          </div>

          {/* Collapse + Search */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onToggle}
              title="Close sidebar"
              className="p-1.5 rounded-lg hover:bg-amber-500/20 text-slate-400 hover:text-white transition"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Search"
              className="p-1.5 rounded-lg hover:bg-amber-500/20 text-slate-400 hover:text-white transition"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ================= NEW CHAT ================= */}
        <button
          type="button"
          onClick={onNewChat}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-xl
            bg-gradient-to-r from-amber-500/20 to-orange-600/15
            hover:from-amber-500/30 hover:to-orange-600/25
            border border-amber-500/20 text-sm text-white mb-4 transition"
        >
          <MessageSquarePlus className="w-4 h-4 text-amber-400" />
          New Chat
        </button>

        {/* ================= FEATURES ================= */}
        <div className="mb-4">
          <button
            type="button"
            onClick={() => setOpenFeatures((p) => !p)}
            className="flex items-center justify-between w-full px-2 py-1 mb-1 text-[10px] uppercase tracking-widest text-slate-400 hover:text-amber-300 transition"
          >
            <span>Features</span>
            <ChevronRight
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                openFeatures ? "rotate-90" : "rotate-0"
              }`}
            />
          </button>

          {openFeatures && (
            <nav className="space-y-1">
              {features.map(({ name, icon: Icon }) => (
                <button
                  key={name}
                  type="button"
                  className="flex items-center gap-3 w-full px-2 py-1.5 rounded-lg
                    hover:bg-amber-500/15 text-sm text-slate-400 hover:text-white transition"
                >
                  <Icon className="w-4 h-4 text-amber-400/80" />
                  {name}
                </button>
              ))}
            </nav>
          )}
        </div>

        {/* ================= RECENT CHATS ================= */}
        <div className="flex-1 min-h-0 flex flex-col mb-3">
          <button
            type="button"
            onClick={() => setOpenRecent((p) => !p)}
            className="flex items-center justify-between w-full px-2 py-1 mb-1 text-[10px] uppercase tracking-widest text-slate-400 hover:text-amber-300 transition"
          >
            <span>Recent Chats</span>
            <ChevronRight
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                openRecent ? "rotate-90" : "rotate-0"
              }`}
            />
          </button>

          {openRecent && (
            <div className="flex-1 min-h-0 flex flex-col">
              {chats.length === 0 ? (
                <p className="px-2 py-1.5 text-xs text-slate-500 italic">
                  No recent chats
                </p>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                    {chats.map((chatItem) => (
                      <button
                        key={chatItem.id}
                        type="button"
                        onClick={() => onSelectChat(chatItem.id)}
                        className={`w-full text-left px-2 py-1.5 rounded-lg group transition ${
                          activeChatId === chatItem.id
                            ? "bg-amber-500/20 border border-amber-500/30"
                            : "hover:bg-amber-500/10"
                        }`}
                      >
                        <p className="text-xs text-slate-200 group-hover:text-white truncate">
                          {chatItem.title}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {chatItem.time}
                        </p>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="mt-2 w-full flex items-center justify-between px-3 py-1.5 rounded-xl
                      border border-amber-500/20 bg-amber-500/10 hover:bg-amber-500/20
                      text-[11px] text-slate-200 transition"
                  >
                    <span>View all chats</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* ================= UPGRADE CARD ================= */}
        <div className="mt-auto rounded-2xl bg-gradient-to-b from-amber-500/20 to-orange-600/5 border border-amber-500/20 p-3">
          <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center mb-2">
            <ArrowUpCircle className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-xs font-semibold text-white">Upgrade to Pro</p>
          <p className="text-[10px] text-slate-300 mt-1">
            Get more tools, faster AI and unlimited features
          </p>
          <p className="text-sm font-bold text-white mt-2">
            $49 <span className="text-[10px] font-normal text-slate-400">/month</span>
          </p>
          <button
            type="button"
            className="mt-2 w-full py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-black text-xs font-semibold hover:opacity-90 transition"
          >
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
}