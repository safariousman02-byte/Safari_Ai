import { PanelLeftOpen, Plus, Bell, Settings } from "lucide-react";

export default function Topbar({
  isSidebarOpen,
  onToggleSidebar,
  onNewChat,
  onOpenSettings,
  hasUnread,       // <-- true when AI has a new unread reply
  onClearUnread,   // <-- clears notification badge
}) {
  return (
    <header className="h-14 flex items-center justify-between px-6 backdrop-blur-md
      bg-[var(--bg-surface)] border-b border-[var(--border-accent)]">

      {/* LEFT */}
      <div className="flex items-center gap-3">
        {!isSidebarOpen && (
          <button
            type="button"
            onClick={onToggleSidebar}
            title="Open sidebar"
            className="p-2 rounded-lg bg-[var(--accent-soft)] hover:opacity-80
              text-[var(--accent-text)] border border-[var(--border-accent)] transition"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        )}
        <img src="/Gemini_Generated_Image.png" alt="Safari" className="w-8 h-8 object-contain" />
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onNewChat}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full
            bg-[var(--accent-soft)] hover:opacity-90 border border-[var(--border-accent)]
            text-xs font-medium text-[var(--accent-text)] transition"
        >
          <Plus className="w-3.5 h-3.5" /> New Chat
        </button>

        {/* Bell with unread badge */}
        <button
          type="button"
          title="Notifications"
          onClick={onClearUnread}
          className="relative p-2 rounded-full bg-[var(--accent-soft)] hover:opacity-90
            border border-[var(--border-accent)] text-[var(--accent-text)] transition"
        >
          <Bell className="w-4 h-4" />

          {/* Notification tag */}
          {hasUnread && (
            <span className="absolute -top-1 -right-1 flex items-center justify-center
              w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold shadow">
              !
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          title="Settings"
          className="p-2 rounded-full bg-[var(--accent-soft)] hover:opacity-90
            border border-[var(--border-accent)] text-[var(--accent-text)] transition"
        >
          <Settings className="w-4 h-4" />
        </button>

        <button
          type="button"
          title="Profile"
          className="w-8 h-8 rounded-full border border-[var(--border-accent)]
            bg-[var(--accent)] hover:opacity-90 transition"
        />
      </div>
    </header>
  );
}