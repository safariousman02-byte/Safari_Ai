import { ChevronDown, PanelLeftOpen } from "lucide-react";

export default function Topbar({ isSidebarOpen, onToggleSidebar }) {
  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-white/5">
      <div className="flex items-center gap-3">
        {!isSidebarOpen && (
          <button
            type="button"
            onClick={onToggleSidebar}
            title="Open sidebar"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        )}

        <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-white/5 text-xs tracking-tight text-slate-300 transition">
  <span className="font-medium text-white">Safari</span>
  <span className="text-slate-500 font-mono text-[10px]">v4.2</span>
  <ChevronDown className="w-3 h-3 text-slate-500" />
</button>

      </div>

      {/* right side unchanged */}
      <div className="flex items-center gap-6 text-xs">
        <button className="text-white font-medium">Dashboard</button>
        <button className="text-slate-400 hover:text-white transition">Settings</button>
        <button className="text-slate-400 hover:text-white transition">Help & Support</button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 border border-white/20" />
      </div>
    </header>
  );
}