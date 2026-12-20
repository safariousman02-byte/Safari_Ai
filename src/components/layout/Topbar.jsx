import { ChevronDown } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-white/5">
      {/* Model selector */}
      <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 hover:bg-white/10">
        <span className="w-2 h-2 rounded-full bg-cyan-400" />
        Safari v4.2
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {/* Nav & Profile */}
      <div className="flex items-center gap-6 text-xs">
        <button className="text-white font-medium">Dashboard</button>
        <button className="text-slate-400 hover:text-white transition">Settings</button>
        <button className="text-slate-400 hover:text-white transition">Help & Support</button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 border border-white/20" />
      </div>
    </header>
  );
}