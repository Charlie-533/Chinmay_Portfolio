import { useState, useRef, useEffect } from "react";
import { 
  User, 
  MapPin, 
  ShieldCheck, 
  Terminal, 
  Cpu, 
  HardDrive, 
  Shield, 
  Activity 
} from "lucide-react";

function About() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      command: "initialize",
      output: [
        "SYSTEM INTERFACE [ONLINE]",
        "Welcome to Chinmay's Portfolio Terminal.",
        "Type 'help' to see the list of available commands.",
      ]
    }
  ]);

  const inputRef = useRef(null);
  const terminalLogRef = useRef(null);

  useEffect(() => {
    if (history.length > 1 && terminalLogRef.current) {
      terminalLogRef.current.scrollTop = terminalLogRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    if (trimmed === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    let response = [];
    if (trimmed === "") {
      response = [];
    } else if (trimmed === "help") {
      response = [
        "Available commands:",
        "  help             - Show this help menu",
        "  neofetch         - Display system/analyst information",
        "  cat whoami.txt   - Display profile details",
        "  cat goals.log    - View professional aspirations",
        "  about            - Read biography",
        "  skills           - List technical focus areas",
        "  journey          - View training/academic path",
        "  projects         - View key projects",
        "  contact          - Get contact links",
        "  clear            - Clear console screen"
      ];
    } else if (trimmed === "neofetch") {
      response = [
        "       .---.       OS: Arch Linux x86_64 / Kali Linux",
        "      /     \\      Host: Cybersecurity Analyst Workstation",
        "      \\  o  /      Kernel: 6.12.0-kali-amd64",
        "       `---'       Uptime: 4 days, 12 hours, 23 mins",
        "                   Shell: zsh 5.9",
        "                   Resolution: 1920x1080",
        "                   DE: Xfce 4.18",
        "                   WM: Xfwm4",
        "                   Terminal: alacritty",
        "                   CPU: Intel i5-11400H (12) @ 2.70GHz",
        "                   Memory: 6144MiB / 16384MiB (37%)",
        "                   Certifications: Google CyberSec, CCNA, THM Pentester",
        "                   TryHackMe Rank: Top 5% Global Ranking (500+ Lab Hours)"
      ];
    } else if (trimmed === "cat whoami.txt" || trimmed === "whoami.txt" || trimmed === "whoami") {
      response = [
        "NAME: CHINMAY",
        "ROLE: Cybersecurity Practitioner & Network Security Learner",
        "STATUS: B.Tech in Computer Science & Cybersecurity Student / Open to Work & Internships / Top 5% TryHackMe",
        "MISSION: Securing digital networks, analyzing system vulnerabilities, and defending architectures.",
        "Interests: Penetration Testing (500+ Lab Hours), Network Design (20+ Scenarios Solved), Linux administration, Splunk Log Analysis."
      ];
    } else if (trimmed === "cat goals.log" || trimmed === "goals.log" || trimmed === "goals") {
      response = [
        "SHORT-TERM GOALS:",
        "[1] Secure a hands-on cybersecurity internship or associate role.",
        "[2] Conduct further network simulation labs with Cisco Packet Tracer.",
        "[3] Develop automated Python scripts for security log scanning.",
        "LONG-TERM GOALS:",
        "[1] Obtain advanced security certifications (like OSCP / CEH).",
        "[2] Design and secure large-scale enterprise network infrastructures."
      ];
    } else if (trimmed === "about") {
      response = [
        "I am a passionate Cybersecurity graduate who loves learning how to secure systems and protect data.",
        "I enjoy finding vulnerabilities, analyzing network logs, and learning about defensive security.",
        "I am looking for opportunities to grow as a security professional."
      ];
    } else if (trimmed === "skills") {
      response = [
        "Core focus areas:",
        "  - Computer Networking (Routing, Switching, VLANs, CCNA labs)",
        "  - Linux Administration & Shell Scripting",
        "  - Vulnerability Assessment & Threat Hunting",
        "  - Security Log Analysis (Splunk, Wireshark)",
        "  - Incident Response & SOC Operations"
      ];
    } else if (trimmed === "journey") {
      response = [
        "Path summary:",
        "  - Cisco Routing & Switching Lab Practicals (2026)",
        "  - Offensive Security Platform Training (2025)",
        "  - Google Cybersecurity Certification (2025)",
        "  - B.Tech - Computer Science / Cybersecurity Focus (2021-2025)"
      ];
    } else if (trimmed === "projects") {
      response = [
        "Key projects:",
        "  - Network Security & Routing Simulation",
        "  - Vulnerability Assessment Lab",
        "  - Incident Response Log Analysis",
        "(Scroll down to the 'My Projects' section to see detailed descriptions!)"
      ];
    } else if (trimmed === "contact") {
      response = [
        "Reach out via:",
        "  - Email: Mayanechinmay8@gmail.com (or use the form in the Contact section)",
        "  - GitHub: github.com/Charlie-533",
        "  - LinkedIn: linkedin.com/in/chinmay-mayane-3b8998357"
      ];
    } else {
      response = [
        `bash: command not found: ${cmd}`,
        "Type 'help' to see available commands."
      ];
    }

    setHistory((prev) => [...prev, { command: cmd, output: response }]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleCommand(input);
    }
  };

  const handleContainerClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left items-stretch">
      {/* Left Column: Profile Details & Stats */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-950/20 border border-purple-500/20 rounded-full text-purple-glow text-xs uppercase tracking-wider font-mono">
            <span>Identity Profile</span>
          </div>
          <h2 className="text-3xl font-extrabold font-mono tracking-tight text-slate-100 flex items-center gap-2">
            <User className="w-6 h-6 text-purple-400" /> About Me
          </h2>
          <p className="text-slate-400 leading-relaxed font-sans text-sm">
            I am a passionate Cybersecurity graduate who loves learning how to secure systems and protect data. I enjoy finding vulnerabilities, analyzing network logs, and learning about defensive security. I am looking for opportunities to grow as a security professional.
          </p>
        </div>

        {/* Telemetry Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="bg-slate-950/50 border border-purple-500/10 hover:border-purple-500/30 hover:shadow-[0_0_15px_rgba(0,186,255,0.05)] rounded-xl p-4 transition-all duration-300 flex flex-col justify-between">
            <div className="text-3xl font-mono font-bold text-cyan-glow glow-text-cyan mb-1">Top 5%</div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">TryHackMe Ranking</div>
          </div>
          
          <div className="bg-slate-950/50 border border-purple-500/10 hover:border-purple-500/30 hover:shadow-[0_0_15px_rgba(0,186,255,0.05)] rounded-xl p-4 transition-all duration-300 flex flex-col justify-between">
            <div className="text-3xl font-mono font-bold text-cyan-glow glow-text-cyan mb-1">500+</div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Security Lab Hours</div>
          </div>

          <div className="bg-slate-950/50 border border-purple-500/10 hover:border-purple-500/30 hover:shadow-[0_0_15px_rgba(0,186,255,0.05)] rounded-xl p-4 transition-all duration-300 flex flex-col justify-between">
            <div className="text-3xl font-mono font-bold text-cyan-glow glow-text-cyan mb-1">20+</div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Network Scenarios Solved</div>
          </div>

          <div className="bg-slate-950/50 border border-purple-500/10 hover:border-purple-500/30 hover:shadow-[0_0_15px_rgba(0,186,255,0.05)] rounded-xl p-4 transition-all duration-300 flex flex-col justify-between">
            <div className="text-3xl font-mono font-bold text-cyan-glow glow-text-cyan mb-1">4+</div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Credits Earned</div>
          </div>
        </div>

        {/* Quick Profile Info */}
        <div className="border-t border-purple-500/10 pt-4 flex flex-col gap-2 font-mono text-xs text-slate-400">
          <div className="flex justify-between">
            <span>LOCATION:</span>
            <span className="text-slate-200 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-purple-400" /> India
            </span>
          </div>
          <div className="flex justify-between">
            <span>TARGET ROLE:</span>
            <span className="text-slate-200">Cyber Security Associate</span>
          </div>
          <div className="flex justify-between">
            <span>STATUS:</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> OPEN TO OPPORTUNITIES
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Terminal Emulator */}
      <div className="lg:col-span-7 flex flex-col h-[400px] bg-slate-950/80 border border-purple-500/20 hover:border-purple-500/40 rounded-2xl overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.05)]">
        {/* Terminal Header */}
        <div className="bg-slate-950 border-b border-purple-500/20 px-4 py-2.5 flex items-center justify-between select-none">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/60"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60"></div>
          </div>
          <div className="text-[10px] font-mono text-purple-400 flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-purple-400" />
            <span>guest@chinmay-sec: ~</span>
          </div>
          <div className="flex items-center gap-1 text-[8px] font-mono text-purple-400/60 px-1.5 py-0.5 border border-purple-500/20 rounded">
            <span>SSH // ENCRYPTED</span>
          </div>
        </div>

        {/* Terminal Log Console */}
        <div 
          ref={terminalLogRef}
          onClick={handleContainerClick}
          className="flex-1 p-4 overflow-y-auto space-y-3 font-mono text-xs text-slate-350 cursor-text select-text scrollbar-thin scrollbar-thumb-purple-500/20"
        >
          {history.map((entry, idx) => (
            <div key={idx} className="space-y-1">
              {entry.command !== "initialize" && (
                <div className="flex items-center text-purple-400/80 font-bold">
                  <span className="mr-1.5">guest@chinmay-sec:~$</span>
                  <span className="text-slate-200">{entry.command}</span>
                </div>
              )}
              <div className="pl-3 space-y-0.5">
                {entry.output.map((line, lIdx) => (
                  <div key={lIdx} className="whitespace-pre-wrap leading-relaxed text-slate-300">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="flex items-center text-slate-200 pt-1">
            <span className="text-purple-400/80 font-bold mr-1.5">guest@chinmay-sec:~$</span>
            <input 
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-slate-200 font-mono text-xs caret-purple-400 p-0 m-0"
            />
          </div>
        </div>

        {/* Terminal Quick Action Buttons */}
        <div className="bg-slate-950/60 border-t border-purple-500/20 p-2.5 shrink-0 flex flex-wrap gap-2 items-center">
          <button 
            onClick={() => handleCommand("cat whoami.txt")}
            className="px-2.5 py-1 rounded bg-purple-500/10 border border-purple-500/20 hover:border-purple-500 hover:bg-purple-500/20 text-purple-400 font-mono text-[10px] transition-all duration-200 cursor-pointer"
          >
            cat whoami.txt
          </button>
          <button 
            onClick={() => handleCommand("neofetch")}
            className="px-2.5 py-1 rounded bg-purple-500/10 border border-purple-500/20 hover:border-purple-500 hover:bg-purple-500/20 text-purple-400 font-mono text-[10px] transition-all duration-200 cursor-pointer"
          >
            neofetch
          </button>
          <button 
            onClick={() => handleCommand("cat goals.log")}
            className="px-2.5 py-1 rounded bg-purple-500/10 border border-purple-500/20 hover:border-purple-500 hover:bg-purple-500/20 text-purple-400 font-mono text-[10px] transition-all duration-200 cursor-pointer"
          >
            cat goals.log
          </button>
          <button 
            onClick={() => handleCommand("clear")}
            className="ml-auto px-2.5 py-1 rounded bg-rose-500/10 border border-rose-500/20 hover:border-rose-500 hover:bg-rose-500/20 text-rose-400 font-mono text-[10px] transition-all duration-200 cursor-pointer"
          >
            clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default About;