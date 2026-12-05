import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Terminal, Award, FolderGit2, MailOpen, UserCheck, Briefcase } from "lucide-react";

// Reusable Custom Glassmorphic Security Panel Wrapper
function OpsConsoleWindow({ title, icon, statusText, colorClass = "cyan", children }) {
  const borderColors = {
    cyan: "border-cyan-500/20 shadow-[0_0_20px_rgba(0,186,255,0.05)] focus-within:border-cyan-500/40",
    purple: "border-purple-500/20 shadow-[0_0_20px_rgba(0,85,255,0.05)] focus-within:border-purple-500/40",
    emerald: "border-emerald-500/20 shadow-[0_0_20px_rgba(0,229,255,0.05)] focus-within:border-emerald-500/40",
    amber: "border-amber-500/20 shadow-[0_0_20px_rgba(13,44,108,0.1)] focus-within:border-amber-500/40",
  };

  const glowTexts = {
    cyan: "text-cyan-glow",
    purple: "text-purple-glow",
    emerald: "text-emerald-glow",
    amber: "text-amber-glow",
  };

  const statusBg = {
    cyan: "bg-cyan-500/10 text-cyan-glow border-cyan-500/20",
    purple: "bg-purple-500/10 text-purple-glow border-purple-500/20",
    emerald: "bg-emerald-500/10 text-emerald-glow border-emerald-500/20",
    amber: "bg-amber-500/10 text-amber-glow border-amber-500/20",
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <div className={`glass-panel border rounded-2xl overflow-hidden flex flex-col transition-all duration-500 ${borderColors[colorClass]}`}>
        {/* Console Header Bar */}
        <div className="bg-slate-950/85 border-b border-cyber-border/30 px-5 py-4 flex items-center justify-between select-none">
          <div className="flex gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-rose-500/45 hover:bg-rose-500 transition-colors"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-amber-500/45 hover:bg-amber-500 transition-colors"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/45 hover:bg-emerald-500 transition-colors"></div>
          </div>
          <div className="text-xs font-mono font-bold tracking-widest flex items-center gap-2">
            <span className={`${glowTexts[colorClass]}`}>{icon}</span>
            <span className="text-slate-200 uppercase">{title}</span>
          </div>
          <div className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 border text-[10px] rounded font-mono tracking-widest ${statusBg[colorClass]}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
            <span>{statusText}</span>
          </div>
        </div>
        {/* Console Content Area */}
        <div className="p-4 md:p-10 bg-slate-950/20">
          {children}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-cyber-bg bg-cyber-grid text-slate-100 flex flex-col justify-between relative">
      <div 
        className="fixed top-0 left-0 h-0.5 bg-cyan-glow z-[60] shadow-[0_0_10px_#00baff] transition-all duration-75" 
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="scanlines"></div>
      <Navbar />
      <main className="flex-grow z-10 space-y-4 pb-8">
        {/* Continuous single page sections */}
        <section id="home" className="scroll-mt-20">
          <Hero />
        </section>

        <section id="about" className="scroll-mt-20">
          <OpsConsoleWindow 
            title="About Me" 
            icon={<UserCheck className="w-4 h-4 text-purple-glow" />}
            statusText="PROFILE_LOADED"
            colorClass="purple"
          >
            <About />
          </OpsConsoleWindow>
        </section>

        <section id="skills" className="scroll-mt-20">
          <OpsConsoleWindow 
            title="My Skills" 
            icon={<Terminal className="w-4 h-4 text-cyan-glow" />}
            statusText="DIAGNOSTICS_OK"
            colorClass="cyan"
          >
            <Skills />
          </OpsConsoleWindow>
        </section>

        <section id="journey" className="scroll-mt-20">
          <OpsConsoleWindow 
            title="My Journey" 
            icon={<Briefcase className="w-4 h-4 text-purple-glow" />}
            statusText="TIMELINE_LOADED"
            colorClass="purple"
          >
            <Journey />
          </OpsConsoleWindow>
        </section>

        <section id="projects" className="scroll-mt-20">
          <OpsConsoleWindow 
            title="My Projects" 
            icon={<FolderGit2 className="w-4 h-4 text-emerald-glow" />}
            statusText="INTEGRITY_OK"
            colorClass="emerald"
          >
            <Projects />
          </OpsConsoleWindow>
        </section>

        <section id="certifications" className="scroll-mt-20">
          <OpsConsoleWindow 
            title="Certifications" 
            icon={<Award className="w-4 h-4 text-amber-glow" />}
            statusText="STATUS_VERIFIED"
            colorClass="amber"
          >
            <Certifications />
          </OpsConsoleWindow>
        </section>

        <section id="contact" className="scroll-mt-20">
          <OpsConsoleWindow 
            title="Contact Me" 
            icon={<MailOpen className="w-4 h-4 text-cyan-glow" />}
            statusText="CHANNEL_ONLINE"
            colorClass="cyan"
          >
            <Contact />
          </OpsConsoleWindow>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;