import { Award, Calendar, Key, ShieldCheck } from "lucide-react";

function Certifications() {
  const certifications = [
    {
      name: "Google Cybersecurity Professional Certificate",
      issuer: "Google Career Academy",
      date: "May 2025",
      id: "GGL-SEC-5592",
      verificationLink: "https://www.coursera.org"
    },
    {
      name: "Cisco Certified Network Associate (CCNA 200-301)",
      issuer: "Cisco Systems",
      date: "September 2024",
      id: "CS-301-200-XX",
      verificationLink: "https://www.credly.com"
    },
    {
      name: "TryHackMe Junior Penetration Tester",
      issuer: "TryHackMe",
      date: "October 2025",
      id: "THM-JR-PENTEST-881",
      verificationLink: "https://tryhackme.com"
    },
    {
      name: "TryHackMe SOC Level 1",
      issuer: "TryHackMe",
      date: "November 2025",
      id: "THM-SOC-L1-442",
      verificationLink: "https://tryhackme.com"
    }
  ];

  return (
    <div className="space-y-10 text-left">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-950/20 border border-cyan-500/20 rounded-full text-cyan-glow text-xs uppercase tracking-wider font-mono">
          <span>My Certifications</span>
        </div>
        <h2 className="text-3xl font-extrabold font-mono tracking-tight text-slate-100 flex items-center gap-2">
          Certifications
        </h2>
        <p className="text-slate-400 leading-relaxed font-sans text-sm max-w-2xl">
          Verified professional certifications demonstrating my core knowledge in cybersecurity, systems, and computer networking.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="glass-panel-cyan border border-cyan-500/15 shadow-[0_0_20px_rgba(0,186,255,0.03)] hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(0,186,255,0.12)] p-6 rounded-2xl flex flex-col justify-between hover:shadow-2xl transition-all duration-500 group"
          >
            <div className="space-y-5">
              {/* Badge Icon & Verification Label */}
              <div className="flex justify-between items-center">
                <div className="p-2.5 bg-slate-950/40 border border-cyan-500/15 group-hover:border-cyan-500/30 rounded-xl transition-colors">
                  <Award className="w-7 h-7 text-cyan-glow group-hover:scale-110 transition-transform duration-500" />
                </div>
                <span className="flex items-center gap-1.5 text-[9px] text-cyan-glow bg-sky-950/20 border border-cyan-500/25 px-2.5 py-0.5 rounded font-mono uppercase font-bold tracking-wider">
                  <ShieldCheck className="w-3 h-3 text-cyan-glow" /> VERIFIED
                </span>
              </div>

              {/* Title & Issuer */}
              <div className="space-y-1">
                <h3 className="text-base font-bold font-mono text-slate-200 group-hover:text-cyan-glow transition-colors tracking-wide leading-snug">
                  {cert.name}
                </h3>
                <p className="text-xs text-slate-400 font-sans">
                  Issued by {cert.issuer}
                </p>
              </div>
            </div>

            {/* Metadata Footer */}
            <div className="mt-8 pt-5 border-t border-cyber-border/10 space-y-4 text-xs font-mono text-slate-450">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-slate-500">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span>Date Issued: <span className="text-slate-350">{cert.date}</span></span>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <Key className="w-4 h-4 text-slate-500" />
                  <span>Certificate ID: <span className="text-slate-350 text-[10px]">{cert.id}</span></span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certifications;