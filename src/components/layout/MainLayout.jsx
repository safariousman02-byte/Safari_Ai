import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Sparkles, Plus, Wrench, Brain, Mic, ArrowUp, ArrowUpRight, Image, Video, Code2 } from 'lucide-react';

const tools = [
  {
    title: 'Image Generator',
    desc: 'Turn ideas into stunning visuals in seconds.',
    icon: Image,
  },
  {
    title: 'Video Generator',
    desc: 'Create cinematic videos from simple prompts.',
    icon: Video,
  },
  {
    title: 'Dev Assistant',
    desc: 'Accelerate development with intelligent assistance.',
    icon: Code2,
  },
];

export default function MainLayout() {
  return (
    <div className="flex h-screen w-screen bg-[#070a0f] text-white overflow-hidden p-2">
      {/* App Shell Frame */}
      <div className="flex w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-[#0b0f14] shadow-2xl">
        <Sidebar />

        <main className="flex-1 flex flex-col relative bg-gradient-to-b from-[#101923] via-[#0b0f14] to-[#0b0f14]">
          <Topbar />

          {/* Center Content */}
          <div className="flex-1 flex flex-col items-center justify-center px-8 max-w-4xl mx-auto w-full">
            {/* Orb */}
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-emerald-400 shadow-[0_0_40px_rgba(34,211,238,0.5)] mb-4" />

            <p className="text-xs tracking-[0.25em] text-slate-400 uppercase mb-2">
              Welcome Back
            </p>
            <h1 className="text-2xl md:text-3xl font-semibold text-white mb-8">
              Bring your ideas to life today
            </h1>

            {/* Prompt Box */}
            <div className="w-full rounded-2xl bg-white/[0.03] border border-white/10 p-4 backdrop-blur-md mb-6">
              <div className="flex items-center gap-2 text-slate-400 mb-6">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <input
                  type="text"
                  placeholder="Ask me anything..."
                  className="bg-transparent w-full outline-none text-sm text-white placeholder:text-slate-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300">
                    <Plus className="w-4 h-4" />
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300">
                    <Wrench className="w-3.5 h-3.5" /> Tools
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300">
                    <Brain className="w-3.5 h-3.5" /> Deep Think
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/5 text-xs text-slate-300">
                    <Mic className="w-3.5 h-3.5" /> Voice
                  </button>
                  <button className="p-2 rounded-full bg-white text-black hover:bg-slate-200">
                    <ArrowUp className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              {tools.map(({ title, desc, icon: Icon }) => (
                <div
                  key={title}
                  className="group p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/30 hover:bg-white/[0.05] transition cursor-pointer relative"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-2 rounded-lg bg-white/5">
                      <Icon className="w-4 h-4 text-slate-300" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}