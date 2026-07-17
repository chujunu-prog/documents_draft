import { Rocket, ShieldCheck } from "lucide-react";

export function Header() {
  return (
    <header className="bg-hanwha-gray-dark text-white py-6 px-8 shadow-lg mb-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-hanwha-orange p-2 rounded-lg">
            <Rocket size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold uppercase tracking-widest text-white">Aero-Draft AI</h1>
            <p className="text-xs text-gray-400 font-mono">MOBILITY SYSTEMS DIVISION | HANWHA AEROSPACE</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-green-400 border border-green-400/30 px-3 py-1 rounded-full bg-green-400/5">
          <ShieldCheck size={14} />
          SECURE CLOSED-NETWORK ENVIRONMENT
        </div>
      </div>
    </header>
  );
}
