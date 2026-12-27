import { X, Radio, Volume2, Languages, Play, Square } from "lucide-react";

/**
 * Settings Modal: manages voice configuration
 * - Voice Activation (hands-free mode)
 * - Auto-Read Replies (TTS on completion)
 * - Translate Voice To (language)
 */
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
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-[#0e0c0a] border border-amber-500/25 shadow-2xl p-6 text-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between mb-5 border-b border-white/10 pb-3">
          <h2 className="text-lg font-semibold text-white">Settings</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section: Voice Settings */}
        <div className="space-y-4 text-sm">
          <p className="text-xs uppercase tracking-widest text-amber-400/80 font-semibold">
            Voice Configuration
          </p>

          {/* 1. Voice Activation (Hands-Free) */}
          <label className="flex items-center justify-between cursor-pointer bg-white/[0.03] p-3 rounded-xl border border-white/5">
            <span className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-amber-400" />
              Voice Activation (Hands-Free)
            </span>
            <input
              type="checkbox"
              checked={voiceActivation}
              onChange={(e) => setVoiceActivation(e.target.checked)}
              className="accent-amber-500 w-4 h-4"
            />
          </label>

          {/* 2. Auto-Read Replies */}
          <label className="flex items-center justify-between cursor-pointer bg-white/[0.03] p-3 rounded-xl border border-white/5">
            <span className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-amber-400" />
              Auto-Read AI Replies
            </span>
            <input
              type="checkbox"
              checked={autoRead}
              onChange={(e) => setAutoRead(e.target.checked)}
              className="accent-amber-500 w-4 h-4"
            />
          </label>

          {/* 3. Voice Translation */}
          <div className="bg-white/[0.03] p-3 rounded-xl border border-white/5">
            <label className="flex items-center gap-2 mb-2">
              <Languages className="w-4 h-4 text-amber-400" />
              Translate Spoken Voice To
            </label>
            <select
              value={translateTo}
              onChange={(e) => setTranslateTo(e.target.value)}
              className="w-full bg-[#14110e] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white outline-none"
            >
              <option value="none">No translation</option>
              <option value="en">English</option>
              <option value="fr">French</option>
              <option value="es">Spanish</option>
              <option value="de">German</option>
              <option value="ar">Arabic</option>
            </select>
          </div>

          {/* 4. Test Voice buttons */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => speak("Hello! I am Safari, your AI assistant.")}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-xs text-amber-200 transition"
            >
              <Play className="w-3.5 h-3.5" /> Test Voice
            </button>
            <button
              type="button"
              onClick={stopSpeaking}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition"
            >
              <Square className="w-3.5 h-3.5" /> Stop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}