import { useState, useRef, useEffect } from "react";
import {
  Plus,
  Image as ImageIcon,
  Camera,
  PenTool,
  LayoutTemplate,
} from "lucide-react";

export default function PlusMenu({
  onUploadFile,       // Callback for Upload Image / File
  onOpenWebcam,       // Callback for Take Screenshot / Webcam
  onOpenCanvas,       // Callback for Create New Canvas / Scratchpad
  onUseTemplate,      // Callback for Use Template
}) {
  // Controls whether the dropdown menu is open
  const [open, setOpen] = useState(false);
  // Ref to detect clicks outside the menu so it auto-closes
  const menuRef = useRef(null);

  // Close menu when clicking anywhere outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Menu options configuration
  const options = [
    {
      label: "Upload Image / File",
      icon: ImageIcon,
      action: onUploadFile,
    },
    {
      label: "Take Screenshot / Webcam",
      icon: Camera,
      action: onOpenWebcam,
    },
    {
      label: "Create New Canvas / Scratchpad",
      icon: PenTool,
      action: onOpenCanvas,
    },
    {
      label: "Use Template",
      icon: LayoutTemplate,
      action: onUseTemplate,
    },
  ];

  // Handle clicking an option: run callback and close menu
  const handleSelect = (action) => {
    if (action) action();
    setOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* ================= PLUS BUTTON ================= */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        title="More options"
        className="p-2 rounded-lg bg-white/5 hover:bg-amber-500/20 text-slate-300 transition"
      >
        {/* Plus icon rotates 45deg into an X when open */}
        <Plus
          className={`w-4 h-4 transition-transform duration-300 ease-in-out ${
            open ? "rotate-45 text-amber-400" : "rotate-0"
          }`}
        />
      </button>

      {/* ================= DROPDOWN MENU ================= */}
      {open && (
        <div
          className="absolute bottom-full left-0 mb-2 w-60 rounded-xl
            bg-[#0e0c0a]/95 backdrop-blur-xl border border-amber-500/20
            shadow-[0_8px_30px_rgba(0,0,0,0.6)] p-1.5 z-50
            animate-fade-in"
        >
          {options.map(({ label, icon: Icon, action }) => (
            <button
              key={label}
              type="button"
              onClick={() => handleSelect(action)}
              className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg
                text-xs text-slate-300 hover:text-white
                hover:bg-amber-500/15 transition text-left"
            >
              <Icon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}