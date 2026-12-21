import {
  Search, MessageSquarePlus, Image, Video, Code2, LayoutGrid,
  FolderKanban, Sparkles, ArrowUpCircle, PanelLeftClose, ArrowRight,
  ListTree
} from 'lucide-react';

const features = [
  { name: 'Images', icon: Image },
  { name: 'Videos', icon: Video },
  { name: 'Codex', icon: Code2 },
  { name: 'Apps', icon: LayoutGrid },
  { name: 'Projects', icon: FolderKanban },
];

const chats = [
  'Image Editing Request',
  'Replace characters request',
  'Shuriken Notification Message',
  'Image Concept Creation',
  'Design Enhancement Guide',
];

// Replace the old chats array with objects:
const recentChats = [
  { title: "The Future of AI", time: "Today" },
  { title: "Brainstorming Ideas", time: "Today" },
  { title: "Python Code Help", time: "Yesterday" },
  { title: "Design a Website", time: "Yesterday" },
  { title: "Workout Plan", time: "2 days ago" },
];

export default function Sidebar({ isOpen, onToggle }) {
  return (
    <aside
      className={`h-full bg-[#0d1218] border-r border-white/5 text-slate-300 transition-all duration-300 overflow-hidden shrink-0 ${
        isOpen ? "w-64 border-r" : "w-0 border-r-0"
      }`}
    >
      <div className="w-64 h-full flex flex-col p-4">
        {/* Brand + Toggle + Search */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-400 to-emerald-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-black" />
            </div>
            <span className="font-semibold text-white tracking-wide">Safari</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={onToggle}
              title="Close sidebar"
              className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400">
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* New Chat */}
        <button className="flex items-center gap-2 w-full px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm text-white mb-6 transition">
          <MessageSquarePlus className="w-4 h-4 text-cyan-400" />
          New Chat
        </button>

        {/* Features */}
        <div className="mb-6">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-2 px-2">Features</p>
          <nav className="space-y-1">
            {features.map(({ name, icon: Icon }) => (
              <button
                key={name}
                className="flex items-center gap-3 w-full px-2 py-2 rounded-lg hover:bg-white/5 text-sm text-slate-400 hover:text-white transition"
              >
                <Icon className="w-4 h-4" />
                {name}
              </button>
            ))}
          </nav>
        </div>

        {/* Recent Chats */}
<div className="flex-1 min-h-0 flex flex-col mb-3">
  <div className="flex items-center justify-between mb-2 px-2">
    <p className="text-[11px] font-medium text-slate-400 tracking-wide">
      Recent Chats
    </p>
    <ListTree className="w-3.5 h-3.5 text-slate-400" />
  </div>

  <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 custom-scrollbar">
    {recentChats.map((chat) => (
      <button
        key={chat.title}
        className="w-full text-left px-2 py-1 rounded-lg hover:bg-white/5 group transition"
      >
        <p className="text-xs text-slate-200 group-hover:text-white truncate">
          {chat.title}
        </p>
        <p className="text-[10px] text-slate-500 mt-0.5">
          {chat.time}
        </p>
      </button>
    ))}
  </div>

  </div>


        {/* View all chats button */}
  <button className="mt-2 w-full flex items-center justify-between px-3 py-2 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-xs text-slate-300 transition">
    <span>View all chats</span>
    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
  </button>

      </div>
    </aside>
  );
}