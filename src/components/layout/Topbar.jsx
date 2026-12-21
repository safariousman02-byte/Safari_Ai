import { ChevronDown, PanelLeftOpen, Plus, Bell } from "lucide-react";

export default function Topbar({
  isSidebarOpen,
  onToggleSidebar,
  onNewChat,
}) {
  return (
    <header className="h-14 flex items-center justify-between px-6 bg-[#08080a]/60 backdrop-blur-md border-b border-white/10">
      {/* ================= LEFT: Sidebar toggle + Model selector ================= */}
      <div className="flex items-center gap-3">
        {!isSidebarOpen && (
          <button
            type="button"
            onClick={onToggleSidebar}
            title="Open sidebar"
            className="p-2 rounded-lg bg-white/5 hover:bg-amber-500/20 text-slate-300 border border-white/10 transition"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        )}

        {/* Model selector pill */}
        
          <img
            src="/public/Gemini_Generated_Image.png"
            alt="Safari"
            className="w-12 h-12 object-contain"
          />
          
      </div>

      {/* ================= RIGHT: New Chat + Bell + Avatar ================= */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onNewChat}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full
            bg-white/[0.06] hover:bg-amber-500/20
            border border-white/10 text-xs font-medium text-white transition"
        >
          <Plus className="w-3.5 h-3.5 text-slate-300" />
          New Chat
        </button>

        <button
          type="button"
          title="Notifications"
          className="p-2 rounded-full bg-white/[0.06] hover:bg-amber-500/20 border border-white/10 text-slate-300 transition"
        >
          <Bell className="w-4 h-4" />
        </button>

        <button
          type="button"
          title="Profile"
          className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 border border-white/20 overflow-hidden hover:opacity-90 transition"
        >
          {/* Optional profile image here */}
        </button>
      </div>
    </header>
  );
}