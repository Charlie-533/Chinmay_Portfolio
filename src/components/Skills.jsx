import { Shield, Target, Cpu, CheckCircle2 } from "lucide-react";

function Skills() {
  const skillCategories = [
    {
      title: "Offensive Security (Pentesting)",
      icon: <Target className="w-5 h-5 text-cyan-glow" />,
      colorClass: "glass-panel-cyan",
      gradient: "from-cyan-glow to-emerald-glow shadow-[0_0_10px_rgba(0,186,255,0.3)]",
      textColor: "text-cyan-glow",
      items: [
        { name: "Nmap & Network Recon", level: 90 },
        { name: "Metasploit Framework", level: 80 },
        { name: "Burp Suite (Web Auditing)", level: 75 },
        { name: "Active Directory Exploits", level: 70 }
      ]
    },
    {
      title: "Defensive Security (SecOps)",
      icon: <Shield className="w-5 h-5 text-emerald-glow" />,
      colorClass: "glass-panel-emerald",
      gradient: "from-emerald-glow to-purple-glow shadow-[0_0_10px_rgba(0,229,255,0.3)]",
      textColor: "text-emerald-glow",
      items: [
        { name: "SIEM Operations (Splunk)", level: 85 },
        { name: "Wireshark Packet Analysis", level: 80 },
        { name: "Vulnerability Management", level: 75 },
        { name: "Syslog Incident Diagnostics", level: 70 }
      ]
    },
    {
      title: "Systems & Networking",
      icon: <Cpu className="w-5 h-5 text-purple-glow" />,
      colorClass: "glass-panel-purple",
      gradient: "from-purple-glow to-amber-glow shadow-[0_0_10px_rgba(0,85,255,0.3)]",
      textColor: "text-purple-glow",
      items: [
        { name: "Linux Administration", level: 85 },
        { name: "Python Security Scripting", level: 80 },
        { name: "Cisco Networking (CCNA)", level: 90 },
        { name: "Bash Process Automation", level: 75 }
      ]
    }
  ];

  return (
    <div className="space-y-10 text-left">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-950/20 border border-cyan-500/20 rounded-full text-cyan-glow text-xs uppercase tracking-wider font-mono">
          <span>My Technical Skills</span>
        </div>
        <h2 className="text-3xl font-extrabold font-mono tracking-tight text-slate-100 flex items-center gap-2">
          Core Skills
        </h2>
        <p className="text-slate-400 leading-relaxed font-sans text-sm max-w-2xl">
          Here is an overview of the security tools, operating systems, and networking concepts that I have studied and worked with in my labs and projects.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className={`border p-6 rounded-2xl space-y-6 hover:shadow-2xl transition-all duration-500 ${category.colorClass}`}
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-cyber-border/20">
              <div className="p-2 bg-slate-950/40 border border-cyber-border/10 rounded-lg">
                {category.icon}
              </div>
              <h3 className="font-mono font-bold text-slate-200 text-xs tracking-wider uppercase">
                {category.title}
              </h3>
            </div>

            {/* Skill Items */}
            <div className="space-y-5 font-mono">
              {category.items.map((skill, sIdx) => (
                <div key={sIdx} className="space-y-2">
                  <div className="flex justify-between text-xs items-center">
                    <span className="text-slate-350 flex items-center gap-1.5 hover:text-slate-200 transition-colors">
                      <CheckCircle2 className="w-3.5 h-3.5 opacity-60 text-slate-400" />
                      {skill.name}
                    </span>
                    <span className={`font-bold ${category.textColor}`}>{skill.level}%</span>
                  </div>
                  {/* Progress Bar Track */}
                  <div className="w-full h-2 bg-slate-950/80 rounded-full overflow-hidden border border-cyber-border/10">
                    <div
                      className={`h-full bg-gradient-to-r rounded-full transition-all duration-1000 ${category.gradient}`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;