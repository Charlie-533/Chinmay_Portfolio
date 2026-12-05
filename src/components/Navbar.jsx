import { useState, useEffect } from "react";
import { Shield, Menu, X, Activity } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About Me", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Journey", id: "journey" },
    { label: "Projects", id: "projects" },
    { label: "Certificates", id: "certifications" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ["home", "about", "skills", "journey", "projects", "certifications", "contact"];
      const scrollPosition = window.scrollY + 160; // Offset for sticky navbar

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    handleScrollSpy(); // Initial call
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 68; // Offset for fixed navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = Math.max(0, elementPosition - offset);

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className="fixed w-full bg-slate-950/45 backdrop-blur-xl border-b border-cyber-border/40 py-4 px-6 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand/Logo */}
        <div 
          onClick={() => handleNavClick("home")} 
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 blur-md rounded-full group-hover:bg-cyan-500/35 transition-colors"></div>
            <Shield className="relative w-6.5 h-6.5 text-cyan-glow group-hover:rotate-12 transition-transform duration-500" />
          </div>
          <span className="font-mono font-bold text-sm tracking-wider text-slate-100 flex items-center gap-1.5 select-none">
            Chinmay <span className="text-cyan-glow">|</span> <span className="text-slate-400 group-hover:text-cyan-glow transition-colors">Cybersecurity Portfolio</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative whitespace-nowrap font-mono text-xs tracking-widest uppercase transition-all duration-300 py-1.5 cursor-pointer bg-transparent border-none outline-none ${
                  isActive
                    ? "text-cyan-glow font-semibold"
                    : "text-slate-400 hover:text-slate-150"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-glow to-emerald-glow rounded-full shadow-[0_0_8px_rgba(0,186,255,0.6)]"></span>
                )}
              </button>
            );
          })}
          
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 bg-sky-950/20 border border-cyan-500/20 rounded-full text-[10px] font-mono text-cyan-glow tracking-widest uppercase animate-pulse-glow whitespace-nowrap">
            <Activity className="w-3.5 h-3.5" />
            <span>STATUS: ONLINE</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 bg-slate-900/40 border border-cyber-border/40 rounded-lg text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-[68px] left-0 w-full bg-slate-950/95 backdrop-blur-2xl border-b border-cyber-border/30 p-6 flex flex-col gap-4 font-mono">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm py-2 border-b border-slate-900/60 tracking-wider transition-colors text-left bg-transparent border-none outline-none cursor-pointer ${
                  isActive ? "text-cyan-glow font-bold" : "text-slate-400 hover:text-cyan-glow"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="flex items-center justify-center gap-2 py-2.5 bg-cyan-950/20 border border-cyan-500/25 rounded-lg text-xs text-cyan-glow">
            <Activity className="w-4 h-4" />
            <span>SYSTEM STATUS: ONLINE</span>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;