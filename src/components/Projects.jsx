import { useState } from "react";
import {
  ExternalLink,
  Terminal,
  ShieldAlert,
  MonitorCheck,
  GitFork,
  GitCommit,
  Check,
  FolderCode,
  FolderOpen,
  Play,
  Globe,
  UtensilsCrossed,
} from "lucide-react";
import PythonProjectsModal from "./PythonProjectsModal";
import WebTechProjectsModal from "./WebTechProjectsModal";
import FoodieHubModal from "./FoodieHubModal";
import { pythonProjectsData } from "../data/pythonProjects";
import { webTechProjectsData } from "../data/webTechProjects";
import { foodieHubData } from "../data/foodieHubProject";

function Projects() {
  const [isPythonModalOpen, setIsPythonModalOpen] = useState(false);
  const [selectedUnitId, setSelectedUnitId] = useState("all");
  const [isWebTechModalOpen, setIsWebTechModalOpen] = useState(false);
  const [selectedWebTechUnitId, setSelectedWebTechUnitId] = useState("all");
  const [isFoodieHubModalOpen, setIsFoodieHubModalOpen] = useState(false);

  const openPythonExplorer = (unitId = "all") => {
    setSelectedUnitId(unitId);
    setIsPythonModalOpen(true);
  };

  const openWebTechExplorer = (unitId = "all") => {
    setSelectedWebTechUnitId(unitId);
    setIsWebTechModalOpen(true);
  };

  const totalPythonPrograms = pythonProjectsData.units.reduce(
    (sum, unit) => sum + unit.count,
    0
  );

  const totalWebTechPrograms = webTechProjectsData.units.reduce(
    (sum, unit) => sum + unit.count,
    0
  );

  const projects = [
    {
      title: "Network Scanner Tool",
      description: "A custom Python script integrated with Nmap to automate network port scanning. It discovers active devices in a subnet, checks for open ports, and outputs the results in JSON format.",
      icon: <Terminal className="w-6 h-6 text-cyan-glow" />,
      tags: ["Python", "Nmap", "JSON Parsing", "Socket Programming"],
      codeLink: "https://github.com/Charlie-533/network-scanner",
      status: "COMPLETED",
      branch: "main",
      commits: "12",
      colorClass: "glass-panel-cyan"
    },
    {
      title: "Vulnerability Assessment Lab",
      description: "Set up a virtual home lab to practice scanning target systems. Used Nessus to find system misconfigurations, generated security reports, and implemented recommended security fixes.",
      icon: <ShieldAlert className="w-6 h-6 text-emerald-glow" />,
      tags: ["Nessus", "Virtual Labs", "Vulnerability Scanning", "Remediation"],
      codeLink: "https://github.com/Charlie-533/vuln-assessment",
      status: "COMPLETED",
      branch: "main",
      commits: "8",
      colorClass: "glass-panel-emerald"
    },
    {
      title: "SOC SIEM Monitoring Lab",
      description: "Configured a local Splunk SIEM environment to monitor syslog feeds. Created custom dashboards to visualize active logins and set up alert rules for suspicious activities like brute-force attempts.",
      icon: <MonitorCheck className="w-6 h-6 text-purple-glow" />,
      tags: ["Splunk SIEM", "Syslog Analysis", "Alert Rules", "Log Monitoring"],
      codeLink: "https://github.com/Charlie-533/soc-dashboard",
      status: "COMPLETED",
      branch: "main",
      commits: "15",
      colorClass: "glass-panel-purple"
    },
    {
      title: "FoodieHub",
      description: "A responsive multi-page restaurant web application featuring Home, Interactive Menu with category filters & localStorage cart, About, Photo Gallery, Table Reservation, and Contact pages. Click to preview the live site output or open the GitHub repository.",
      icon: <UtensilsCrossed className="w-6 h-6 text-emerald-glow" />,
      tags: ["HTML5", "CSS3", "JavaScript", "6 Interactive Pages"],
      codeLink: foodieHubData.repoUrl,
      status: "LIVE PROJECT",
      branch: "main",
      commits: `${foodieHubData.files.length} files`,
      colorClass: "glass-panel-emerald",
      onOpenInteractive: () => setIsFoodieHubModalOpen(true),
      ctaLabel: "Live Output & Code",
      showGithubButton: true,
    },
    {
      title: "Python Projects",
      description: `Complete MCA Python Programming (2026-27) archive featuring ${totalPythonPrograms} programs organized across 4 units — covering Foundations & Control Structures, Functions & Modules, Strings & Collections, and File I/O, Exceptions & Standard Libraries. Click to browse every program and view its execution output.`,
      icon: <FolderCode className="w-6 h-6 text-cyan-glow" />,
      tags: ["Python 3", "4 Units", `${totalPythonPrograms} Programs`, "Live Outputs"],
      codeLink: pythonProjectsData.repoUrl,
      status: "4 UNITS",
      branch: "main",
      commits: `${totalPythonPrograms} files`,
      colorClass: "glass-panel-cyan",
      onOpenInteractive: () => openPythonExplorer("all"),
      ctaLabel: "Open All 4 Units & Outputs",
    },
    {
      title: "Web Technology Projects",
      description: `Complete Web Technology Assignments archive featuring ${totalWebTechPrograms} programs organized across 5 units — covering HTML5 Fundamentals, Complex Tables, 50 Forms & Validation controls, 50 CSS3/SVG/Canvas designs, and JavaScript DOM & Event programs. Click to browse every unit and view live interactive outputs.`,
      icon: <Globe className="w-6 h-6 text-emerald-glow" />,
      tags: ["HTML5", "CSS3", "JavaScript", `5 Units · ${totalWebTechPrograms} Programs`],
      codeLink: webTechProjectsData.repoUrl,
      status: "5 UNITS",
      branch: "main",
      commits: `${totalWebTechPrograms} files`,
      colorClass: "glass-panel-emerald",
      onOpenInteractive: () => openWebTechExplorer("all"),
      ctaLabel: "Open All 5 Units & Live Outputs",
    }
  ];

  const folderArchives = [
    {
      badge: "Python Projects Folder // MCA 2026-27",
      heading: `All 4 Units (${totalPythonPrograms} Programs & Outputs)`,
      ctaText: `View All ${totalPythonPrograms} Outputs`,
      units: pythonProjectsData.units,
      onOpen: openPythonExplorer,
      gridClass: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
      panelClass: "glass-panel-cyan border-cyan-500/20 hover:border-cyan-glow/60",
    },
    {
      badge: "Web Technology Projects Folder // web-tech-assignment",
      heading: `All 5 Units (${totalWebTechPrograms} Programs & Live Outputs)`,
      ctaText: `View All ${totalWebTechPrograms} Live Outputs`,
      units: webTechProjectsData.units,
      onOpen: openWebTechExplorer,
      gridClass: "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4",
      panelClass: "glass-panel-emerald border-emerald-500/20 hover:border-emerald-glow/60",
    },
  ];

  return (
    <div className="space-y-10 text-left">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-950/20 border border-cyan-500/20 rounded-full text-cyan-glow text-xs uppercase tracking-wider font-mono">
          <span>Featured Projects</span>
        </div>
        <h2 className="text-3xl font-extrabold font-mono tracking-tight text-slate-100 flex items-center gap-2">
          Projects
        </h2>
        <p className="text-slate-400 leading-relaxed font-sans text-sm max-w-2xl">
          Here are some of the projects I built while studying and training in cybersecurity, Python programming, and web technology. Click on <span className="text-cyan-glow font-mono">Python Projects</span>, <span className="text-emerald-glow font-mono">Web Technology Projects</span>, or any unit folder below to explore all codes and live outputs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            onClick={project.onOpenInteractive || undefined}
            className={`border p-6 rounded-2xl flex flex-col justify-between hover:shadow-2xl transition-all duration-500 group relative overflow-hidden ${project.colorClass} ${
              project.onOpenInteractive ? "cursor-pointer" : ""
            }`}
          >
            <div className="space-y-5">
              {/* Card Header */}
              <div className="flex justify-between items-center">
                <div className="p-2.5 bg-slate-950/40 border border-cyber-border/10 rounded-xl group-hover:border-cyber-border/30 transition-colors">
                  {project.icon}
                </div>
                <div className="flex gap-2">
                  <span className="flex items-center gap-1 text-[9px] text-cyan-glow bg-sky-950/20 border border-cyan-500/25 px-2 py-0.5 rounded font-mono uppercase font-bold tracking-wider">
                    <Check className="w-3 h-3" /> {project.status}
                  </span>
                  <a
                    href={project.codeLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 bg-slate-950/40 border border-cyber-border/15 hover:border-cyan-glow/30 rounded-lg text-slate-400 hover:text-cyan-glow transition-all duration-200"
                    title="Open GitHub Repository"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold font-mono text-slate-200 group-hover:text-cyan-glow transition-colors tracking-wide">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans min-h-[72px]">
                  {project.description}
                </p>
              </div>

              {/* Repo Metadata HUD */}
              <div className="bg-slate-950/40 border border-cyber-border/10 rounded-xl p-3 flex justify-between font-mono text-[10px] text-slate-500">
                <div className="flex items-center gap-1">
                  <GitFork className="w-3.5 h-3.5" />
                  <span>branch: <span className="text-slate-350">{project.branch}</span></span>
                </div>
                <div className="flex items-center gap-1">
                  <GitCommit className="w-3.5 h-3.5" />
                  <span>
                    {project.onOpenInteractive ? "programs:" : "commits:"}{" "}
                    <span className="text-slate-350">{project.commits}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {/* Tags/Tech Stack */}
              <div className="flex flex-wrap gap-2 justify-start">
                {project.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 bg-slate-950/50 border border-cyber-border/10 rounded text-slate-450 font-mono text-[9px] uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.onOpenInteractive && (
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      project.onOpenInteractive();
                    }}
                    className="flex-1 min-w-[160px] py-2.5 px-4 rounded-xl bg-cyan-500/15 hover:bg-cyan-glow border border-cyan-500/35 text-cyan-glow hover:text-slate-950 font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{project.ctaLabel}</span>
                  </button>
                  {project.showGithubButton && (
                    <a
                      href={project.codeLink}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="py-2.5 px-4 rounded-xl bg-slate-900/75 hover:bg-emerald-glow border border-emerald-500/35 text-emerald-glow hover:text-slate-950 font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Dedicated Folder Showcases — Python (4 Units) & Web Technology (5 Units) */}
      {folderArchives.map((archive, archiveIdx) => (
        <div key={archiveIdx} className="pt-4 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cyber-border/20 pt-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-glow uppercase tracking-wider">
                <FolderOpen className="w-4 h-4" />
                <span>{archive.badge}</span>
              </div>
              <h3 className="text-xl font-bold font-mono text-slate-100">
                {archive.heading}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => archive.onOpen("all")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-glow border border-emerald-500/35 text-emerald-glow hover:text-slate-950 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{archive.ctaText}</span>
            </button>
          </div>

          <div className={archive.gridClass}>
            {archive.units.map((unit) => (
              <button
                key={unit.id}
                type="button"
                onClick={() => archive.onOpen(unit.id)}
                className={`text-left p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between gap-4 group cursor-pointer ${archive.panelClass}`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-glow">
                      <FolderOpen className="w-4 h-4 shrink-0" />
                      Unit {unit.unitNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-[10px] font-mono text-cyan-glow font-bold">
                      {unit.count} Programs
                    </span>
                  </div>
                  <h4 className="text-sm font-bold font-mono text-slate-100 group-hover:text-cyan-glow transition-colors leading-snug">
                    {unit.title.replace(/^Unit \d+:\s*/, "")}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    {unit.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-cyber-border/15 flex items-center justify-between text-[11px] font-mono text-emerald-glow">
                  <span>Click for Code & Output</span>
                  <Play className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}

      {isPythonModalOpen && (
        <PythonProjectsModal
          key={selectedUnitId}
          isOpen={isPythonModalOpen}
          initialUnitId={selectedUnitId}
          onClose={() => setIsPythonModalOpen(false)}
        />
      )}

      {isWebTechModalOpen && (
        <WebTechProjectsModal
          key={selectedWebTechUnitId}
          isOpen={isWebTechModalOpen}
          initialUnitId={selectedWebTechUnitId}
          onClose={() => setIsWebTechModalOpen(false)}
        />
      )}

      {isFoodieHubModalOpen && (
        <FoodieHubModal
          isOpen={isFoodieHubModalOpen}
          onClose={() => setIsFoodieHubModalOpen(false)}
        />
      )}
    </div>
  );
}

export default Projects;