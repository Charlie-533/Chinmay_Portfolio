import { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Globe,
  Code,
  Copy,
  Check,
  ExternalLink,
  RotateCw,
  ArrowUpRight,
  FileCode,
  UtensilsCrossed,
  Play,
} from "lucide-react";
import { foodieHubData } from "../data/foodieHubProject";

function FoodieHubModal({ isOpen, onClose }) {
  const files = foodieHubData.files;
  const [selectedFileId, setSelectedFileId] = useState(files[0]?.id || "index-html");
  const [previewPagePath, setPreviewPagePath] = useState("index.html");
  const [viewMode, setViewMode] = useState("split"); // "split" | "output" | "code"
  const [copied, setCopied] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const activeFile = useMemo(
    () => files.find((f) => f.id === selectedFileId) || files[0],
    [files, selectedFileId]
  );

  const pageFiles = useMemo(() => files.filter((f) => f.isPage), [files]);
  const assetFiles = useMemo(() => files.filter((f) => !f.isPage), [files]);

  const handleSelectFile = (file) => {
    setSelectedFileId(file.id);
    if (file.isPage) {
      setPreviewPagePath(file.path);
    }
  };

  const handleCopy = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (!isOpen) return null;

  const codeLines = (activeFile?.code || "").split("\n");
  const liveSrc = `${foodieHubData.liveBasePath}/${previewPagePath}`;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-7xl h-[92dvh] sm:h-[90vh] glass-panel border border-cyan-500/30 rounded-2xl overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,186,255,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Console Bar */}
        <div className="bg-slate-950/90 border-b border-cyber-border/30 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex gap-2">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-3.5 h-3.5 rounded-full bg-rose-500/65 hover:bg-rose-500 transition-colors cursor-pointer"
              />
              <div className="w-3.5 h-3.5 rounded-full bg-amber-500/50" />
              <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/50" />
            </div>
            <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold tracking-wider text-slate-100">
              <UtensilsCrossed className="w-4 h-4 text-emerald-glow shrink-0" />
              <span>FOODIEHUB PROJECT</span>
              <span className="text-slate-500 hidden md:inline">//</span>
              <span className="text-emerald-glow/90 text-xs hidden md:inline">
                6 INTERACTIVE PAGES · HTML5 · CSS3 · JS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <a
              href={liveSrc}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/35 hover:bg-emerald-glow hover:text-slate-950 text-xs font-mono text-emerald-glow font-semibold transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Open Full Site</span>
            </a>
            <a
              href={foodieHubData.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/70 border border-cyber-border/25 hover:border-cyan-glow/50 text-xs font-mono text-slate-300 hover:text-cyan-glow transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GitHub Repo</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-900/70 border border-cyber-border/25 hover:border-rose-500/50 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              aria-label="Close FoodieHub Explorer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Split Body */}
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 overflow-hidden">
          {/* Left File & Page Explorer */}
          <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-cyber-border/20 bg-slate-950/40 flex flex-col shrink-0 max-h-[175px] sm:max-h-[205px] lg:max-h-none lg:min-h-0">
            <div className="px-4 py-2.5 border-b border-cyber-border/15 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Project Files ({files.length})</span>
              <span className="text-emerald-glow text-[10px]">FoodieHub_Project</span>
            </div>

            <div className="flex-1 overflow-y-auto cyber-scroll p-2.5 space-y-4">
              <div className="space-y-1.5">
                <div className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-glow">
                  Pages ({pageFiles.length})
                </div>
                {pageFiles.map((file) => {
                  const isActive = activeFile?.id === file.id;
                  const isShowingPreview = previewPagePath === file.path;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => handleSelectFile(file)}
                      className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
                        isActive
                          ? "bg-cyan-500/12 border-cyan-glow/50 shadow-[0_0_15px_rgba(0,186,255,0.12)]"
                          : "bg-slate-900/35 border-cyber-border/10 hover:border-cyber-border/35 hover:bg-slate-900/65"
                      }`}
                    >
                      <span
                        className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold shrink-0 mt-0.5 ${
                          isActive
                            ? "bg-cyan-glow text-slate-950"
                            : "bg-slate-800/90 text-cyan-glow/85"
                        }`}
                      >
                        {file.type}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs font-mono font-semibold truncate ${
                            isActive ? "text-cyan-glow" : "text-slate-200"
                          }`}
                        >
                          {file.label}
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono truncate mt-0.5">
                          {file.path} · {file.lines}L
                        </p>
                      </div>
                      <Play
                        className={`w-3.5 h-3.5 shrink-0 mt-1 ${
                          isShowingPreview ? "text-emerald-glow" : "text-slate-600"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <div className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-glow">
                  Styles & Script ({assetFiles.length})
                </div>
                {assetFiles.map((file) => {
                  const isActive = activeFile?.id === file.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => handleSelectFile(file)}
                      className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
                        isActive
                          ? "bg-cyan-500/12 border-cyan-glow/50 shadow-[0_0_15px_rgba(0,186,255,0.12)]"
                          : "bg-slate-900/35 border-cyber-border/10 hover:border-cyber-border/35 hover:bg-slate-900/65"
                      }`}
                    >
                      <span
                        className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold shrink-0 mt-0.5 ${
                          isActive
                            ? "bg-cyan-glow text-slate-950"
                            : "bg-slate-800/90 text-emerald-glow/85"
                        }`}
                      >
                        {file.type}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs font-mono font-semibold truncate ${
                            isActive ? "text-cyan-glow" : "text-slate-200"
                          }`}
                        >
                          {file.label}
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono truncate mt-0.5">
                          {file.path} · {file.lines}L
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Live Website Output & Code Panel */}
          <section className="lg:col-span-9 flex-1 flex flex-col min-h-0 bg-slate-950/20">
            {/* Toolbar */}
            <div className="px-4 sm:px-6 py-3 border-b border-cyber-border/20 bg-slate-950/45 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-glow uppercase font-bold">
                    {activeFile?.type}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1 truncate">
                    <FileCode className="w-3 h-3 text-emerald-glow shrink-0" />
                    {activeFile?.path}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-sans truncate">
                  {activeFile?.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 bg-slate-900/80 border border-cyber-border/20 p-1 rounded-xl font-mono text-[11px] shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode("split")}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "split"
                      ? "bg-cyan-500/20 text-cyan-glow border border-cyan-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Output + Code
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("output")}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "output"
                      ? "bg-emerald-500/20 text-emerald-glow border border-emerald-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Live Output
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("code")}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "code"
                      ? "bg-purple-500/20 text-cyan-glow border border-purple-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Code
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto cyber-scroll p-4 sm:p-6 space-y-5">
              {(viewMode === "split" || viewMode === "output") && (
                <div className="rounded-xl border border-emerald-500/30 bg-slate-950/90 overflow-hidden shadow-[0_0_25px_rgba(0,229,255,0.08)]">
                  <div className="px-4 py-2.5 bg-slate-900/90 border-b border-emerald-500/20 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-xs text-emerald-glow min-w-0">
                      <Globe className="w-3.5 h-3.5 shrink-0" />
                      <span>LIVE OUTPUT</span>
                      <span className="text-[10px] text-slate-400 truncate hidden sm:inline">
                        {liveSrc}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setRefreshKey((k) => k + 1)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-950/80 border border-cyber-border/20 hover:border-cyan-glow/40 text-[10px] font-mono text-slate-300 hover:text-cyan-glow transition-colors cursor-pointer"
                      >
                        <RotateCw className="w-3 h-3" />
                        <span>Reload</span>
                      </button>
                      <a
                        href={liveSrc}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-950/80 border border-cyber-border/20 hover:border-emerald-glow/40 text-[10px] font-mono text-slate-300 hover:text-emerald-glow transition-colors"
                      >
                        <ArrowUpRight className="w-3 h-3" />
                        <span>Open Tab</span>
                      </a>
                    </div>
                  </div>

                  {/* Quick Page Switcher inside Browser Chrome */}
                  <div className="px-3 py-2 bg-slate-950/80 border-b border-cyber-border/15 flex flex-wrap gap-1.5">
                    {pageFiles.map((pg) => (
                      <button
                        key={pg.id}
                        type="button"
                        onClick={() => handleSelectFile(pg)}
                        className={`px-2.5 py-1 rounded-md font-mono text-[10px] transition-colors cursor-pointer border ${
                          previewPagePath === pg.path
                            ? "bg-emerald-500/20 border-emerald-glow/50 text-emerald-glow"
                            : "bg-slate-900/70 border-cyber-border/15 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {pg.label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-white w-full">
                    <iframe
                      key={`${previewPagePath}-${refreshKey}`}
                      title={`FoodieHub - ${previewPagePath}`}
                      src={liveSrc}
                      className={`w-full border-0 bg-white ${
                        viewMode === "output"
                          ? "h-[460px] sm:h-[540px]"
                          : "h-[340px] sm:h-[390px]"
                      }`}
                    />
                  </div>
                </div>
              )}

              {(viewMode === "split" || viewMode === "code") && (
                <div className="rounded-xl border border-cyan-500/25 bg-slate-950/90 overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-900/90 border-b border-cyan-500/20 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-xs text-cyan-glow">
                      <Code className="w-3.5 h-3.5 shrink-0" />
                      <span>SOURCE CODE — {activeFile?.path}</span>
                      <span className="text-[10px] text-slate-400">
                        ({codeLines.length} lines)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(activeFile?.code)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-950/80 border border-cyber-border/20 hover:border-cyan-glow/40 text-[10px] font-mono text-slate-300 hover:text-cyan-glow transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-cyan-glow" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-3 sm:p-4 overflow-x-auto cyber-scroll font-mono text-xs leading-relaxed">
                    <table className="w-full border-collapse">
                      <tbody>
                        {codeLines.map((line, i) => (
                          <tr key={i} className="hover:bg-slate-900/45">
                            <td className="select-none pr-4 text-right text-slate-600 w-8 align-top">
                              {i + 1}
                            </td>
                            <td className="text-slate-200 whitespace-pre">{line || " "}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default FoodieHubModal;
