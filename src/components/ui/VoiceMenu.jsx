import { useState } from "react";
import { Mic, Volume2, Languages, Radio } from "lucide-react";

/**
 * Voice settings popover:
 * - Toggle Voice Activation (hands-free)
 * - Toggle Auto-Read replies
 * - Pick translate language
 */
export default function VoiceMenu({
  voiceActivation,
  setVoiceActivation,
  autoRead,
  setAutoRead,
  translateTo,
  setTranslateTo,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Voice settings trigger button */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        title="Voice settings"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg
          hover:bg-amber-500/20 text-xs text-slate-300 transition"
      >
        <Mic className="w-3.5 h-3.5" />
        Voice
      </button>

      {/* Popover menu */}
      {open && (
        <div className="absolute bottom-full right-0 mb-2 w-64 rounded-xl
          bg-[#0e0c0a]/95 backdrop-blur-xl border border-amber-500/25
          p-3 shadow-xl z-50 space-y-3 text-xs">
          {/* Hands-free voice activation */}
          <label className="flex items-center justify-between cursor-pointer">
            <span className="flex items-center gap-2 text-slate-300">
              <Radio className="w-3.5 h-3.5 text-amber-400" />
              Voice Activation
            </span>
            <input
              type="checkbox"
              checked={voiceActivation}
              onChange={(e) => setVoiceActivation(e.target.checked)}
              className="accent-amber-500"
            />
          </label>

          {/* Auto-read AI replies */}
          <label className="flex items-center justify-between cursor-pointer">
            <span className="flex items-center gap-2 text-slate-300">
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
              Auto-Read Replies
            </span>
            <input
              type="checkbox"
              checked={autoRead}
              onChange={(e) => setAutoRead(e.target.checked)}
              className="accent-amber-500"
            />
          </label>

          {/* Voice translate language */}
          <div>
            <label className="flex items-center gap-2 text-slate-300 mb-1">
              <Languages className="w-3.5 h-3.5 text-amber-400" />
              Translate Voice To
            </label>
            <select
              value={translateTo}
              onChange={(e) => setTranslateTo(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white outline-none"
            >
              <option value="none">No translation</option>
              <option value="en">English</option>
              <option value="fr">French</option>
              <option value="es">Spanish</option>
              <option value="de">German</option>
              <option value="ar">Arabic</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}