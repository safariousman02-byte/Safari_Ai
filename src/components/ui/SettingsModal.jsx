import { useEffect } from "react";
import {
  X,
  Radio,
  Volume2,
  Languages,
  Play,
  Square,
  Palette,
  User,
  Mail,
  Shield,
  LogOut,
} from "lucide-react";

// List of all available themes
const themeList = [
  {
    id: "amber",
    name: "Safari Amber",
    desc: "Deep black + Lion gold",
    preview: "from-[#050507] via-[#b45309] to-[#f59e0b]",
  },
  {
    id: "violet",
    name: "Deep Indigo",
    desc: "Dark violet + neon blue",
    preview: "from-[#0b081b] via-[#4c1d95] to-[#8b5cf6]",
  },
  {
    id: "light",
    name: "Pure Light",
    desc: "White + soft warm gold",
    preview: "from-white via-slate-100 to-amber-200",
  },
  {
    id: "zenith",
    name: "Zenith Light",
    desc: "Lavender + periwinkle",
    preview: "from-[#f5f7ff] via-[#e0e7ff] to-[#818cf8]",
  },
  {
    id: "nova",
    name: "Nova Dark",
    desc: "Black + gold ring",
    preview: "from-[#0a0907] via-[#4a3508] to-[#eab308]",
  },
  {
    id: "ocean",
    name: "Ocean Blue",
    desc: "Navy + steel blue",
    preview: "from-[#0a1931] via-[#1a3d63] to-[#4a7fa7]",
  },
  {
    id: "mono",
    name: "Graphite",
    desc: "Monochrome black to white",
    preview: "from-[#0f0f11] via-[#27272a] to-[#a1a1aa]",
  },
  {
    id: "forest",
    name: "Forest Mint",
    desc: "Deep emerald + mint",
    preview: "from-[#061b15] via-[#0f3d30] to-[#34d399]",
  },
  {
    id: "royal",
    name: "Royal Violet",
    desc: "Black + vivid purple",
    preview: "from-[#0d0218] via-[#7e22ce] to-[#c026d3]",
  },
  {
    id: "crimson",
    name: "Crimson Noir",
    desc: "Black + vivid crimson",
    preview: "from-[#0c0104] via-[#991b1b] to-[#ef4444]",
  },
  {
    id: "arctic",
    name: "Arctic Blue",
    desc: "Deep blue + ice cyan",
    preview: "from-[#001d39] via-[#0a4174] to-[#7bbde8]",
  },
];

export default function SettingsModal({
  isOpen,
  onClose,
  voiceActivation,
  setVoiceActivation,
  autoRead,
  setAutoRead,
  translateTo,
  setTranslateTo,
  speak,
  stopSpeaking,
  theme,
  setTheme,
}) {
  // ================= CLOSE ON ESCAPE KEY =================
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    // ================= OVERLAY (Click outside closes modal) =================
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose} // Clicking the dark backdrop closes modal
    >
      {/* ================= MODAL BOX (stopPropagation prevents closing when clicking inside) ================= */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[85vh] overflow-y-auto custom-scrollbar rounded-2xl
          bg-[var(--bg-shell)] border border-[var(--border-accent)] shadow-2xl p-6 text-[var(--text-main)]"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-5 border-b border-[var(--border-accent)] pb-3">
          <h2 className="text-lg font-semibold text-[var(--text-main)]">
            Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[var(--accent-soft)] text-[var(--accent-text)] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ACCOUNT SECTION */}
        <div className="mb-6">
          <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--accent-text)] font-semibold mb-3">
            <User className="w-3.5 h-3.5" /> Account
          </p>

          <div className="space-y-2 bg-[var(--bg-surface)] p-3 rounded-xl border border-[var(--border-accent)]">
            <div className="flex items-center gap-3 pb-2 border-b border-[var(--border-accent)]">
              <div className="w-10 h-10 rounded-full bg-[var(--accent)] flex items-center justify-center text-black font-bold">
                S
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--text-main)]">
                  Safari User
                </p>
                <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                  <Mail className="w-3 h-3" /> user@safari.ai
                </p>
              </div>
            </div>

            <button className="flex items-center gap-2 w-full px-2 py-1.5 rounded-lg text-xs text-[var(--text-main)] hover:bg-[var(--accent-soft)] transition">
              <Shield className="w-3.5 h-3.5 text-[var(--accent-text)]" />{" "}
              Privacy & Security
            </button>
            <button className="flex items-center gap-2 w-full px-2 py-1.5 rounded-lg text-xs text-red-400 hover:bg-red-500/10 transition">
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* THEME SECTION */}
        <div className="mb-6">
          <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--accent-text)] font-semibold mb-3">
            <Palette className="w-3.5 h-3.5" /> Theme
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
            {themeList.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`p-2.5 rounded-xl border text-left transition ${
                  theme === t.id
                    ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                    : "border-[var(--border-accent)] bg-[var(--bg-surface)] hover:opacity-90"
                }`}
              >
                <div
                  className={`w-full h-6 rounded-md mb-1.5 bg-gradient-to-r ${t.preview}`}
                />
                <p className="text-[11px] font-medium text-[var(--text-main)] truncate">
                  {t.name}
                </p>
                <p className="text-[9px] text-[var(--text-muted)] truncate">
                  {t.desc}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* VOICE SECTION */}
        <div className="space-y-3 text-sm">
          <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--accent-text)] font-semibold">
            <Volume2 className="w-3.5 h-3.5" /> Voice Configuration
          </p>

          {/* Voice Activation */}
          <label className="flex items-center justify-between cursor-pointer bg-[var(--bg-surface)] p-3 rounded-xl border border-[var(--border-accent)]">
            <span className="flex items-center gap-2 text-[var(--text-main)]">
              <Radio className="w-4 h-4 text-[var(--accent-text)]" /> Voice
              Activation (Hands-Free)
            </span>
            <input
              type="checkbox"
              checked={voiceActivation}
              onChange={(e) => setVoiceActivation(e.target.checked)}
              className="accent-[var(--accent)] w-4 h-4"
            />
          </label>

          {/* Auto-Read Replies */}
          <label className="flex items-center justify-between cursor-pointer bg-[var(--bg-surface)] p-3 rounded-xl border border-[var(--border-accent)]">
            <span className="flex items-center gap-2 text-[var(--text-main)]">
              <Volume2 className="w-4 h-4 text-[var(--accent-text)]" />{" "}
              Auto-Read AI Replies
            </span>
            <input
              type="checkbox"
              checked={autoRead}
              onChange={(e) => setAutoRead(e.target.checked)}
              className="accent-[var(--accent)] w-4 h-4"
            />
          </label>

          {/* Translate */}
          <div className="bg-[var(--bg-surface)] p-3 rounded-xl border border-[var(--border-accent)]">
            <label className="flex items-center gap-2 text-[var(--text-main)] mb-2">
              <Languages className="w-4 h-4 text-[var(--accent-text)]" />{" "}
              Translate Spoken Voice To
            </label>
            <select
              value={translateTo}
              onChange={(e) => setTranslateTo(e.target.value)}
              className="w-full bg-[var(--bg-shell)] border border-[var(--border-accent)] rounded-lg px-2.5 py-2 text-xs text-[var(--text-main)] outline-none"
            >
              <option value="none">No translation</option>
              <option value="en">English</option>
              <option value="fr">French</option>
              <option value="es">Spanish</option>
              <option value="de">German</option>
              <option value="ar">Arabic</option>
            </select>
          </div>

          {/* Test Voice */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => speak("Hello! I am Safari, your AI assistant.")}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl
                bg-[var(--accent-soft)] hover:opacity-90 text-xs text-[var(--accent-text)] transition"
            >
              <Play className="w-3.5 h-3.5" /> Test Voice
            </button>
            <button
              type="button"
              onClick={stopSpeaking}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl
                bg-[var(--bg-surface)] hover:opacity-90 text-xs text-[var(--text-main)] transition"
            >
              <Square className="w-3.5 h-3.5" /> Stop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
