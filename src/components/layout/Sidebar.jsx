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
  Compass,
  Library,
  Folder,
  CircleDot,
  Hexagon,
  Settings,
  SlidersHorizontal,
  History,
} from "lucide-react";

// Features dropdown items
const features = [
  { name: "Images", icon: Image },
  { name: "Videos", icon: Video },
  { name: "Codex", icon: Code2 },
  { name: "Apps", icon: LayoutGrid },
  { name: "Projects", icon: FolderKanban },
];

// Secondary navigation items
const secondaryNav = [
  { name: "Explore GPTs", icon: Compass },
  { name: "Library", icon: Library },
  { name: "Projects", icon: Folder },
  { name: "Memory", icon: CircleDot },
  { name: "Custom GPTs", icon: Hexagon },
  { name: "Settings", icon: Settings },
];

const handleNewChatClick = () => {
  // Close drawer on mobile only
  if (window.innerWidth < 768) onToggle();
  onNewChat();
};

export default function Sidebar({
  isOpen,
  onToggle,
  recents = [],
  onSelectRecent,
  onNewChat,
  onOpenSettings,
}) {
  // Dropdown toggle states
  const [openFeatures, setOpenFeatures] = useState(false);
  const [openRecent, setOpenRecent] = useState(true);

  return (
    <aside
      style={{ backgroundImage: "var(--sidebar-bg)" }}
      className={`
    /* Mobile: fixed slide-over drawer with theme bg */
    fixed inset-y-0 left-0 z-40
    md:relative md:z-auto
    h-full text-[var(--text-main)] transition-all duration-300 overflow-hidden shrink-0
    border-r border-[var(--sidebar-border)]
    ${
      isOpen
        ? "w-64 translate-x-0"
        : "w-64 -translate-x-full md:w-0 md:translate-x-0 md:border-r-0"
    }
  `}
    >
      {/* Scrollable inner wrapper for the entire sidebar */}
      <div className="w-64 h-full flex flex-col p-4 overflow-y-auto custom-scrollbar">
        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <img
              src="/Gemini_Generated_Image.png"
              alt="Safari Logo"
              className="w-7 h-7 object-contain"
            />
            <span className="font-semibold text-[var(--text-main)] tracking-wide">
              Safari
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onToggle}
              title="Close sidebar"
              className="p-1.5 rounded-lg hover:bg-[var(--sidebar-hover-bg)] text-[var(--sidebar-accent)] transition"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Search"
              className="p-1.5 rounded-lg hover:bg-[var(--sidebar-hover-bg)] text-[var(--sidebar-accent)] transition"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ================= NEW CHAT ================= */}
        <button
          type="button"
          onClick={onNewChat}
          style={{ backgroundImage: "var(--sidebar-btn-grad)" }}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-xl shrink-0
            hover:opacity-90 border border-[var(--sidebar-border)]
            text-sm text-[var(--text-main)] mb-4 transition"
        >
          <MessageSquarePlus className="w-4 h-4 text-[var(--sidebar-accent)]" />
          New Chat
        </button>

        {/* ================= FEATURES DROPDOWN ================= */}
        <div className="mb-3 shrink-0">
          <button
            type="button"
            onClick={() => setOpenFeatures((p) => !p)}
            className="flex items-center justify-between w-full px-2 py-1 mb-1
              text-[10px] uppercase tracking-widest text-[var(--text-muted)]
              hover:text-[var(--sidebar-accent)] transition"
          >
            <span className="flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--sidebar-accent)]" />
              Features
            </span>
            <ChevronRight
              className={`w-3.5 h-3.5 text-[var(--sidebar-accent)] transition-transform duration-200 ${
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
                    hover:bg-[var(--sidebar-hover-bg)]
                    text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] transition"
                >
                  <Icon className="w-4 h-4 text-[var(--sidebar-accent)]" />
                  {name}
                </button>
              ))}
            </nav>
          )}
        </div>

        {/* ================= SECONDARY NAV ================= */}
        <nav className="space-y-1 mb-4 border-t border-[var(--sidebar-border)] pt-3 shrink-0">
          {secondaryNav.map(({ name, icon: Icon }) => (
            <button
              key={name}
              type="button"
              onClick={name === "Settings" ? onOpenSettings : undefined}
              className="flex items-center gap-3 w-full px-2 py-1.5 rounded-lg
                hover:bg-[var(--sidebar-hover-bg)]
                text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] transition"
            >
              <Icon className="w-4 h-4 text-[var(--sidebar-accent)]" />
              {name}
            </button>
          ))}
        </nav>

        {/* ================= RECENT CHATS ================= */}
        {/* Natural height inside scrollable sidebar; no flex-1 conflict */}
        <div className="mb-3 border-t border-[var(--sidebar-border)] pt-3 shrink-0">
          <button
            type="button"
            onClick={() => setOpenRecent((p) => !p)}
            className="flex items-center justify-between w-full px-2 py-1 mb-1
        text-[10px] uppercase tracking-widest text-[var(--text-muted)]
        hover:text-[var(--sidebar-accent)] transition"
          >
            <span className="flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-[var(--sidebar-accent)]" />
              Recent Chats
            </span>
            <ChevronRight
              className={`w-3.5 h-3.5 text-[var(--sidebar-accent)] transition-transform duration-200 ${
                openRecent ? "rotate-90" : "rotate-0"
              }`}
            />
          </button>

          {openRecent && (
            <div>
              {recents.length === 0 ? (
                <p className="px-2 py-1.5 text-xs text-[var(--text-muted)] italic">
                  No recent chats
                </p>
              ) : (
                <div className="max-h-44 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                  {recents.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectRecent?.(item)}
                      className="w-full text-left px-2 py-1.5 rounded-lg group transition hover:bg-[var(--sidebar-hover-bg)]"
                    >
                      <p className="text-xs text-[var(--text-main)] truncate">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-[var(--text-muted)] mt-0.5">
                        {item.time}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* ================= UPGRADE CARD ================= */}
        {/* mt-auto keeps it pinned to bottom when there is spare room, scrolls naturally when tall */}
        <div className="mt-auto shrink-0 rounded-2xl bg-[var(--sidebar-active-bg)] border border-[var(--sidebar-border)] p-3">
          <div className="w-8 h-8 rounded-full bg-[var(--sidebar-hover-bg)] flex items-center justify-center mb-2">
            <ArrowUpCircle className="w-4 h-4 text-[var(--sidebar-accent)]" />
          </div>
          <p className="text-xs font-semibold text-[var(--text-main)]">
            Upgrade to Pro
          </p>
          <p className="text-[10px] text-[var(--text-muted)] mt-1">
            Get more tools, faster AI and unlimited features
          </p>
          <p className="text-sm font-bold text-[var(--text-main)] mt-2">
            $49{" "}
            <span className="text-[10px] font-normal text-[var(--text-muted)]">
              /month
            </span>
          </p>
          <button
            type="button"
            className="mt-2 w-full py-1.5 rounded-lg bg-[var(--sidebar-accent)] text-black text-xs font-semibold hover:opacity-90 transition"
          >
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
}
