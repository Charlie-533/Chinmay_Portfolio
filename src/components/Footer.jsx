import { Shield } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-cyber-bg border-t border-cyber-border/20 py-8 px-6 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        {/* Left: Copyright & Name info */}
        <div className="font-mono text-xs text-gray-500">
          <span>&copy; {new Date().getFullYear()} </span>
          <span className="text-slate-300 font-semibold uppercase">CHINMAY</span>
          <span className="text-slate-650"> // Portfolio</span>
        </div>

        {/* Right: Operational Status nodes */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-glow/5 border border-cyan-glow/15 font-mono text-[10px] text-cyan-glow shadow-[0_0_8px_rgba(0,186,255,0.1)] select-none">
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-glow opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-glow"></span>
          </span>
          <Shield className="w-3.5 h-3.5 text-cyan-glow" />
          <span>System Online</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;