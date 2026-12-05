function Journey() {
  const timeline = [
    {
      year: "2026",
      role: "Cisco Routing & Switching Lab Practicals",
      institution: "Cisco Academy / Lab Projects",
      details: "Gained hands-on experience designing subnets, configuring routers and switches, deploying VLANs, and establishing secure networks."
    },
    {
      year: "2025",
      role: "Offensive Security Platform Training",
      institution: "Offensive Security Labs / Self-Paced",
      details: "Completed training on penetration testing methodologies, active directory security, and vulnerability hunting in lab environments."
    },
    {
      year: "2025",
      role: "Google Cybersecurity Certification",
      institution: "Google Career Academy",
      details: "Obtained foundations in cyber defense, analyzing network logs using Splunk, scripting in Python, and network traffic analysis."
    },
    {
      year: "2021 - 2025",
      role: "Bachelor of Technology (B.Tech)",
      institution: "Engineering College / University",
      details: "Completed undergraduate studies in computer science, software engineering fundamentals, database systems, and networking protocols."
    }
  ];

  return (
    <div className="space-y-10 text-left">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-950/20 border border-cyan-500/20 rounded-full text-cyan-glow text-xs uppercase tracking-wider font-mono">
          <span>My Career Timeline</span>
        </div>
        <h2 className="text-3xl font-extrabold font-mono tracking-tight text-slate-100 flex items-center gap-2">
          My Journey
        </h2>
        <p className="text-slate-400 leading-relaxed font-sans text-sm max-w-2xl">
          A summary of my training, certifications, and hands-on experience in networking and cybersecurity.
        </p>
      </div>

      <div className="relative border-l border-cyber-border/30 pl-6 ml-3 space-y-10 text-left">
        {timeline.map((item, index) => (
          <div key={index} className="relative group">
            {/* Timeline node */}
            <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-slate-950 border-2 border-cyan-glow group-hover:bg-cyan-glow group-hover:border-cyan-glow group-hover:shadow-[0_0_10px_rgba(0,186,255,0.5)] transition-all duration-300 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-glow"></div>
            </div>
            
            <span className="inline-block px-2.5 py-1 mb-2 bg-sky-950/20 border border-sky-500/25 text-cyan-glow font-mono text-[10px] uppercase rounded-md tracking-wider">
              {item.year}
            </span>
            
            <h4 className="text-lg font-bold text-slate-200 font-mono tracking-wide">
              {item.role}
            </h4>
            
            <p className="text-xs text-slate-450 font-mono mb-2">
              {item.institution}
            </p>
            
            <p className="text-sm text-slate-400 leading-relaxed font-sans">
              {item.details}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Journey;
