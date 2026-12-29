import { Image, Video, Code2, ArrowUpRight } from "lucide-react";

export default function ToolCards({ onSelectTool }) {
  // Tool definitions with mode ids
  const tools = [
    {
      mode: "image",
      title: "Image Generator",
      desc: "Turn ideas into stunning visuals in seconds.",
      icon: Image,
    },
    {
      mode: "video",
      title: "Video Generator",
      desc: "Create cinematic videos from simple prompts.",
      icon: Video,
    },
    {
      mode: "dev",
      title: "Dev Assistant",
      desc: "Accelerate development with intelligent assistance.",
      icon: Code2,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-6">
      {tools.map(({ mode, title, desc, icon: Icon }) => (
        <button
          key={mode}
          type="button"
          onClick={() => onSelectTool(mode)}
          className="group p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-accent)]
            hover:border-[var(--accent)] transition cursor-pointer text-left backdrop-blur-md"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="p-2 rounded-lg bg-[var(--accent-soft)]">
              <Icon className="w-4 h-4 text-[var(--accent-text)]" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-[var(--accent-text)] opacity-70 group-hover:opacity-100 transition" />
          </div>
          <h3 className="text-sm font-semibold text-[var(--text-main)] mb-1">
            {title}
          </h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {desc}
          </p>
        </button>
      ))}
    </div>
  );
}
