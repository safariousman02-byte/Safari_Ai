import {
  Search, MessageSquarePlus, Image, Video, Code2, LayoutGrid,
  FolderKanban, Sparkles, ArrowUpCircle, PanelLeftClose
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

        {/* Your Chats */}
        <div className="flex-1 overflow-y-auto mb-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-2 px-2">Your Chats</p>
          <div className="space-y-1">
            {chats.map((chat) => (
              <button
                key={chat}
                className="w-full text-left px-2 py-1.5 rounded-lg text-xs text-slate-400 hover:bg-white/5 hover:text-white truncate transition"
              >
                {chat}
              </button>
            ))}
          </div>
        </div>

        {/* Upgrade Card */}
        <div className="rounded-2xl bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/10 p-3">
          <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center mb-2">
            <ArrowUpCircle className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-xs font-semibold text-white">Upgrade to Pro</p>
          <p className="text-[10px] text-slate-400 mt-1">Get more tools, faster AI and unlimited features</p>
          <p className="text-sm font-bold text-white mt-2">$49 <span className="text-[10px] font-normal text-slate-400">/month</span></p>
          <button className="mt-2 w-full py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-slate-200 transition">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
}