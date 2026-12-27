import { PanelLeftOpen, Plus, Bell, Settings } from "lucide-react";

export default function Topbar({
  isSidebarOpen,   // Controls whether sidebar is visible
  onToggleSidebar, // Opens sidebar when collapsed
  onNewChat,       // Starts a new chat
  onOpenSettings,  // Opens the Settings modal
}) {
  return (
    <header className="h-14 flex items-center justify-between px-6 bg-[#08080a]/60 backdrop-blur-md border-b border-white/10">
      {/* ================= LEFT: Sidebar toggle + Logo ================= */}
      <div className="flex items-center gap-3">
        {/* Show open-sidebar button only when sidebar is hidden */}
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

        {/* Safari lion logo */}
        <img
          src="/Gemini_Generated_Image.png"
          alt="Safari"
          className="w-8 h-8 object-contain"
        />
      </div>

      {/* ================= RIGHT: Actions ================= */}
      <div className="flex items-center gap-3">
        {/* New Chat pill button */}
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

        {/* Notifications bell button */}
        <button
          type="button"
          title="Notifications"
          className="p-2 rounded-full bg-white/[0.06] hover:bg-amber-500/20 border border-white/10 text-slate-300 transition"
        >
          <Bell className="w-4 h-4" />
        </button>

        {/* Settings gear button (replaces plain "Settings" text) */}
        <button
          type="button"
          onClick={onOpenSettings}
          title="Settings"
          className="p-2 rounded-full bg-white/[0.06] hover:bg-amber-500/20 border border-white/10 text-slate-300 hover:text-amber-300 transition"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* Profile avatar */}
        <button
          type="button"
          title="Profile"
          className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 border border-white/20 overflow-hidden hover:opacity-90 transition"
        />
      </div>
    </header>
  );
}