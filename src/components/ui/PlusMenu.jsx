import { useState, useRef, useEffect } from "react";
import {
  Plus, Image as ImageIcon, Camera, PenTool, LayoutTemplate, Mic,
} from "lucide-react";

export default function PlusMenu({
  onUploadFile,
  onOpenWebcam,
  onOpenCanvas,
  onUseTemplate,
  onUploadAudio,
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const audioInputRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const options = [
    { label: "Upload Image / File", icon: ImageIcon, action: onUploadFile },
    { label: "Take Screenshot / Webcam", icon: Camera, action: onOpenWebcam },
    { label: "Create New Canvas / Scratchpad", icon: PenTool, action: onOpenCanvas },
    { label: "Use Template", icon: LayoutTemplate, action: onUseTemplate },
    {
      label: "Upload Audio Clip",
      icon: Mic,
      action: () => audioInputRef.current?.click(),
    },
  ];

  return (
    <div className="relative" ref={menuRef}>
      {/* Hidden audio input */}
      <input
        ref={audioInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onUploadAudio?.(file);
          setOpen(false);
        }}
      />

      {/* Plus button with rotating icon */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        title="More options"
        className="p-2 rounded-lg bg-[var(--accent-soft)] hover:opacity-80
          text-[var(--accent-text)] transition"
      >
        <Plus
          className={`w-4 h-4 transition-transform duration-300 ${
            open ? "rotate-45" : "rotate-0"
          }`}
        />
      </button>

      {/* Dropdown menu */}
      {open && (
        <div
          className="absolute bottom-full left-0 mb-2 w-64 rounded-xl
            bg-[var(--bg-surface)] backdrop-blur-xl
            border border-[var(--border-accent)]
            p-1.5 z-50 animate-fade-in"
        >
          {options.map(({ label, icon: Icon, action }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                action?.();
                setOpen(false);
              }}
              className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg
                text-xs text-[var(--text-main)] hover:bg-[var(--accent-soft)]
                transition text-left"
            >
              <Icon className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}