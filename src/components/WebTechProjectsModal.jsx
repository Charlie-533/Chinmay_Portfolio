import { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Folder,
  FolderOpen,
  FileCode,
  Globe,
  Code,
  Play,
  Copy,
  Check,
  Search,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Layers,
  ListChecks,
  RotateCw,
  ArrowUpRight,
} from "lucide-react";
import { webTechProjectsData } from "../data/webTechProjects";

function buildPreviewHtml(rawCode) {
  const baseStyle = `<style data-portfolio-base="true">
html, body {
  background-color: #ffffff;
  color: #111827;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}
</style>`;

  const previewHelperScript = `<script data-portfolio-helper="true">
(function () {
  function showToast(msg) {
    var existing = document.getElementById("__wt_preview_toast");
    if (existing) existing.remove();
    var el = document.createElement("div");
    el.id = "__wt_preview_toast";
    el.textContent = msg;
    el.style.cssText = "position:fixed;bottom:10px;right:10px;z-index:99999;background:#0f172a;color:#38bdf8;border:1px solid #0284c7;padding:6px 10px;border-radius:8px;font:12px/1.4 monospace;box-shadow:0 4px 14px rgba(0,0,0,0.25);max-width:85%;";
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 2600);
  }

  function makePlaceholderSvg(label) {
    var safe = String(label || "Image").replace(/[<>&"']/g, "");
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>' +
      '<rect width="320" height="200" fill="url(#g)" rx="8"/>' +
      '<circle cx="95" cy="70" r="22" fill="#fde047" opacity="0.9"/>' +
      '<polygon points="20,175 120,95 200,155 255,115 305,175" fill="#1e293b" opacity="0.75"/>' +
      '<text x="160" y="188" text-anchor="middle" fill="#e2e8f0" font-family="monospace" font-size="12">' + safe + '</text>' +
      '</svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  window.addEventListener("error", function (e) {
    var target = e.target;
    if (target && target.tagName === "IMG" && !target.dataset.wtFallback) {
      target.dataset.wtFallback = "1";
      var rawSrc = target.getAttribute("src") || "image";
      target.src = makePlaceholderSvg(rawSrc);
    }
  }, true);

  document.addEventListener("click", function (e) {
    var anchor = e.target.closest ? e.target.closest("a") : null;
    if (!anchor) return;
    var href = anchor.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) {
      return;
    }
    if (/^https?:\\/\\//i.test(href)) {
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
      return;
    }
    e.preventDefault();
    showToast("Demo link target: " + href);
  });

  document.addEventListener("submit", function (e) {
    if (e.defaultPrevented) return;
    var form = e.target;
    if (!form || form.tagName !== "FORM") return;
    var action = form.getAttribute("action");
    if (!action || !/^https?:\\/\\//i.test(action)) {
      e.preventDefault();
      showToast("Form validated & submitted (Live Preview)");
    }
  });
})();
</script>`;

  let html = rawCode || "";
  if (/<head[^>]*>/i.test(html)) {
    html = html.replace(/<head[^>]*>/i, (m) => `${m}\n${baseStyle}`);
  } else if (/<html[^>]*>/i.test(html)) {
    html = html.replace(/<html[^>]*>/i, (m) => `${m}\n<head>${baseStyle}</head>`);
  } else {
    html = `<!DOCTYPE html><html><head>${baseStyle}</head><body>${html}</body></html>`;
  }

  if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, `${previewHelperScript}\n</body>`);
  } else {
    html = `${html}\n${previewHelperScript}`;
  }
  return html;
}

function LazyPreviewFrame({ code, title, heightClass = "h-[300px]" }) {
  const containerRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    if (shouldRender) return;
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldRender]);

  const srcDoc = useMemo(
    () => (shouldRender ? buildPreviewHtml(code) : ""),
    [shouldRender, code]
  );

  return (
    <div ref={containerRef} className={`w-full bg-white ${heightClass}`}>
      {shouldRender ? (
        <iframe
          title={title}
          srcDoc={srcDoc}
          sandbox="allow-scripts allow-modals allow-forms"
          className="w-full h-full border-0 bg-white"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-slate-950/80 text-xs font-mono text-slate-400">
          Loading live output preview...
        </div>
      )}
    </div>
  );
}

function WebTechProjectsModal({ isOpen, initialUnitId = "all", onClose }) {
  const units = webTechProjectsData.units;
  const [selectedUnitId, setSelectedUnitId] = useState(initialUnitId || "all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedProgramId, setSelectedProgramId] = useState(() => {
    if (!initialUnitId || initialUnitId === "all") {
      return units[0]?.programs[0]?.id || "unit-1-q1";
    }
    const found = units.find((u) => u.id === initialUnitId);
    return found?.programs[0]?.id || units[0]?.programs[0]?.id || "unit-1-q1";
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("split"); // "split" | "output" | "code" | "all-outputs"
  const [copiedType, setCopiedType] = useState(null);
  const [previewRefreshKey, setPreviewRefreshKey] = useState(0);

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

  const activeUnit = useMemo(
    () => units.find((u) => u.id === selectedUnitId) || null,
    [units, selectedUnitId]
  );

  const hasLevels = useMemo(
    () => Boolean(activeUnit?.programs.some((p) => p.level)),
    [activeUnit]
  );

  const visiblePrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sourceUnits = q || selectedUnitId === "all" ? units : activeUnit ? [activeUnit] : units;
    const list = [];
    for (const u of sourceUnits) {
      for (const p of u.programs) {
        if (!q && selectedUnitId !== "all" && hasLevels && selectedLevel !== "all") {
          if (p.level !== selectedLevel) continue;
        }
        if (
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.codeId.toLowerCase().includes(q) ||
          p.fileName.toLowerCase().includes(q) ||
          (p.level && p.level.toLowerCase().includes(q)) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q))) ||
          p.code.toLowerCase().includes(q) ||
          u.title.toLowerCase().includes(q)
        ) {
          list.push({
            ...p,
            unitNumber: u.unitNumber,
            unitTitle: u.shortTitle,
            unitFullTitle: u.title,
            unitId: u.id,
          });
        }
      }
    }
    return list;
  }, [activeUnit, selectedUnitId, units, searchQuery, hasLevels, selectedLevel]);

  const groupedVisiblePrograms = useMemo(() => {
    const groups = [];
    const byUnit = new Map();
    for (const p of visiblePrograms) {
      if (!byUnit.has(p.unitId)) {
        const g = {
          unitId: p.unitId,
          unitNumber: p.unitNumber,
          unitFullTitle: p.unitFullTitle,
          programs: [],
        };
        byUnit.set(p.unitId, g);
        groups.push(g);
      }
      byUnit.get(p.unitId).programs.push(p);
    }
    return groups;
  }, [visiblePrograms]);

  const activeProgram = useMemo(() => {
    const fromVisible = visiblePrograms.find((p) => p.id === selectedProgramId);
    if (fromVisible) return fromVisible;
    if (visiblePrograms.length > 0) return visiblePrograms[0];
    return null;
  }, [visiblePrograms, selectedProgramId]);

  const currentIdx = activeProgram
    ? visiblePrograms.findIndex((p) => p.id === activeProgram.id)
    : -1;

  const activePreviewHtml = useMemo(
    () => (activeProgram ? buildPreviewHtml(activeProgram.code) : ""),
    [activeProgram]
  );

  const handleSelectUnit = (unitId) => {
    setSelectedUnitId(unitId);
    setSelectedLevel("all");
    setSearchQuery("");
    if (unitId === "all") {
      if (units[0]?.programs[0]) {
        setSelectedProgramId(units[0].programs[0].id);
      }
    } else {
      const u = units.find((item) => item.id === unitId);
      if (u && u.programs.length > 0) {
        setSelectedProgramId(u.programs[0].id);
      }
    }
  };

  const handleCopy = (text, type) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 1800);
  };

  const handleOpenInNewTab = (code) => {
    if (!code) return;
    const blob = new Blob([buildPreviewHtml(code)], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  if (!isOpen) return null;

  const codeLines = (activeProgram?.code || "").split("\n");
  const totalPrograms = units.reduce((acc, u) => acc + u.count, 0);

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
              <FolderOpen className="w-4 h-4 text-emerald-glow shrink-0" />
              <span>WEB TECHNOLOGY PROJECTS</span>
              <span className="text-slate-500 hidden md:inline">//</span>
              <span className="text-emerald-glow/90 text-xs hidden md:inline">
                WEB-TECH-ASSIGNMENT ({units.length} UNITS · {totalPrograms} PROGRAMS)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <a
              href={webTechProjectsData.repoUrl}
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
              aria-label="Close Web Technology Projects Explorer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Unit Folder Tabs + Search Bar */}
        <div className="bg-slate-950/60 border-b border-cyber-border/20 px-4 sm:px-6 py-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectUnit("all")}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-xs transition-all cursor-pointer border ${
                selectedUnitId === "all" && !searchQuery.trim()
                  ? "bg-emerald-500/15 border-emerald-glow/60 text-emerald-glow shadow-[0_0_15px_rgba(0,229,255,0.18)]"
                  : "bg-slate-900/60 border-cyber-border/20 text-slate-400 hover:text-slate-200 hover:border-cyber-border/40"
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span>All 5 Units</span>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-800/90 text-slate-200">
                {totalPrograms}
              </span>
            </button>

            {units.map((unit) => {
              const isSelected = unit.id === selectedUnitId && !searchQuery.trim();
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => handleSelectUnit(unit.id)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-xs transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-cyan-500/15 border-cyan-glow/60 text-cyan-glow shadow-[0_0_15px_rgba(0,186,255,0.18)]"
                      : "bg-slate-900/60 border-cyber-border/20 text-slate-400 hover:text-slate-200 hover:border-cyber-border/40"
                  }`}
                >
                  {isSelected ? (
                    <FolderOpen className="w-3.5 h-3.5 text-cyan-glow shrink-0" />
                  ) : (
                    <Folder className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  )}
                  <span>Unit {unit.unitNumber}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] ${
                      isSelected
                        ? "bg-cyan-500/20 text-cyan-glow"
                        : "bg-slate-800/80 text-slate-400"
                    }`}
                  >
                    {unit.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full xl:w-72">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search all ${totalPrograms} programs...`}
              className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-slate-900/75 border border-cyber-border/25 focus:border-cyan-glow/60 outline-none text-xs font-mono text-slate-200 placeholder:text-slate-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Main Split Body */}
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 overflow-hidden">
          {/* Left Program List */}
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-cyber-border/20 bg-slate-950/40 flex flex-col shrink-0 max-h-[185px] sm:max-h-[220px] lg:max-h-none lg:min-h-0">
            <div className="px-4 py-2.5 border-b border-cyber-border/15 flex flex-col gap-2 text-[11px] font-mono text-slate-400">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-glow shrink-0" />
                  {searchQuery.trim()
                    ? `Search Results (${visiblePrograms.length})`
                    : selectedUnitId === "all"
                    ? `All 5 Units (${visiblePrograms.length} Programs)`
                    : activeUnit?.title}
                </span>
              </div>

              {hasLevels && selectedUnitId !== "all" && !searchQuery.trim() && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {["all", "Basic", "Intermediate", "Advanced"].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSelectedLevel(lvl)}
                      className={`px-2 py-0.5 rounded-md text-[10px] border transition-colors cursor-pointer ${
                        selectedLevel === lvl
                          ? "bg-cyan-500/20 border-cyan-glow/50 text-cyan-glow"
                          : "bg-slate-900/60 border-cyber-border/20 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {lvl === "all" ? "All Levels" : lvl}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto cyber-scroll p-2.5 space-y-3">
              {groupedVisiblePrograms.length === 0 ? (
                <div className="text-center py-10 px-4 text-xs font-mono text-slate-500">
                  No matching Web Technology programs found.
                </div>
              ) : (
                groupedVisiblePrograms.map((group) => (
                  <div key={group.unitId} className="space-y-1.5">
                    {(selectedUnitId === "all" || searchQuery.trim()) && (
                      <div className="sticky top-0 z-10 px-2.5 py-1.5 rounded-lg bg-slate-900/95 border border-cyan-500/20 text-[10px] font-mono font-bold text-cyan-glow flex items-center justify-between">
                        <span className="truncate">{group.unitFullTitle}</span>
                        <span className="text-slate-400 shrink-0 ml-2">
                          {group.programs.length}
                        </span>
                      </div>
                    )}
                    {group.programs.map((prog) => {
                      const isActive = activeProgram?.id === prog.id && viewMode !== "all-outputs";
                      return (
                        <button
                          key={prog.id}
                          type="button"
                          onClick={() => {
                            setSelectedProgramId(prog.id);
                            if (viewMode === "all-outputs") setViewMode("split");
                          }}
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
                            {selectedUnitId === "all" || searchQuery.trim()
                              ? `U${prog.unitNumber}.${prog.codeId}`
                              : prog.codeId}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-xs font-mono font-semibold truncate ${
                                isActive ? "text-cyan-glow" : "text-slate-200"
                              }`}
                            >
                              {prog.title}
                            </p>
                            <p className="text-[10px] text-slate-500 font-mono truncate mt-0.5">
                              {prog.fileName} · {prog.lines}L
                              {prog.level ? ` · ${prog.level}` : ""}
                            </p>
                          </div>
                          <Play
                            className={`w-3.5 h-3.5 shrink-0 mt-1 ${
                              isActive ? "text-emerald-glow" : "text-slate-600"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </aside>

          {/* Right Program Details + Live Browser Output + Code */}
          <section className="lg:col-span-8 flex-1 flex flex-col min-h-0 bg-slate-950/20">
            {/* Toolbar */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-cyber-border/20 bg-slate-950/45 space-y-2.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1 min-w-0 flex-1">
                  {viewMode === "all-outputs" ? (
                    <>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-glow uppercase font-bold">
                          ALL LIVE OUTPUTS ({visiblePrograms.length})
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold font-mono text-slate-100">
                        {selectedUnitId === "all"
                          ? "All 5 Units — Complete Interactive Output Gallery"
                          : activeUnit?.title}
                      </h3>
                    </>
                  ) : (
                    activeProgram && (
                      <>
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                          <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-glow uppercase font-bold">
                            Unit {activeProgram.unitNumber} · {activeProgram.codeId}
                          </span>
                          {activeProgram.level && (
                            <span className="px-2 py-0.5 rounded bg-purple-500/15 border border-purple-500/30 text-cyan-glow uppercase font-bold">
                              {activeProgram.level}
                            </span>
                          )}
                          <span className="text-slate-400 flex items-center gap-1 truncate">
                            <FileCode className="w-3 h-3 text-emerald-glow shrink-0" />
                            {activeProgram.fileName}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-bold font-mono text-slate-100">
                          {activeProgram.title}
                        </h3>
                        <p className="text-xs text-slate-400 font-sans leading-relaxed">
                          {activeProgram.description}
                        </p>
                      </>
                    )
                  )}
                </div>

                {/* View Switcher */}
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
                  <button
                    type="button"
                    onClick={() => setViewMode("all-outputs")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      viewMode === "all-outputs"
                        ? "bg-emerald-500/25 text-emerald-glow border border-emerald-500/40"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <ListChecks className="w-3 h-3" />
                    <span>All Outputs ({visiblePrograms.length})</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Live Output & Source Code Content Area */}
            <div className="flex-1 overflow-y-auto cyber-scroll p-4 sm:p-6 space-y-5">
              {viewMode === "all-outputs" ? (
                visiblePrograms.map((prog) => (
                  <div
                    key={prog.id}
                    className="rounded-xl border border-cyan-500/25 bg-slate-950/85 overflow-hidden"
                  >
                    <div className="px-4 py-2.5 bg-slate-900/90 border-b border-cyber-border/20 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-glow font-bold">
                          Unit {prog.unitNumber} · {prog.codeId}
                        </span>
                        <span className="text-slate-100 font-semibold">{prog.title}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleOpenInNewTab(prog.code)}
                          className="text-[10px] font-mono text-emerald-glow hover:underline cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>Open Tab</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProgramId(prog.id);
                            setViewMode("split");
                          }}
                          className="text-[10px] font-mono text-cyan-glow hover:underline cursor-pointer"
                        >
                          Inspect Code + Output
                        </button>
                      </div>
                    </div>
                    <LazyPreviewFrame
                      code={prog.code}
                      title={`${prog.unitNumber}-${prog.codeId}-${prog.title}`}
                      heightClass="h-[260px]"
                    />
                  </div>
                ))
              ) : (
                activeProgram && (
                  <>
                    {/* Live Rendered Browser Output Section */}
                    {(viewMode === "split" || viewMode === "output") && (
                      <div className="rounded-xl border border-emerald-500/30 bg-slate-950/90 overflow-hidden shadow-[0_0_25px_rgba(0,229,255,0.08)]">
                        <div className="px-4 py-2.5 bg-slate-900/90 border-b border-emerald-500/20 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-mono text-xs text-emerald-glow min-w-0">
                            <Globe className="w-3.5 h-3.5 shrink-0" />
                            <span>LIVE OUTPUT</span>
                            <span className="text-[10px] text-slate-400 truncate hidden sm:inline">
                              {activeProgram.originalPath}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setPreviewRefreshKey((k) => k + 1)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-950/80 border border-cyber-border/20 hover:border-cyan-glow/40 text-[10px] font-mono text-slate-300 hover:text-cyan-glow transition-colors cursor-pointer"
                              title="Reload Output"
                            >
                              <RotateCw className="w-3 h-3" />
                              <span>Run / Reload</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenInNewTab(activeProgram.code)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-950/80 border border-cyber-border/20 hover:border-emerald-glow/40 text-[10px] font-mono text-slate-300 hover:text-emerald-glow transition-colors cursor-pointer"
                              title="Open full preview in new browser tab"
                            >
                              <ArrowUpRight className="w-3 h-3" />
                              <span>Open Tab</span>
                            </button>
                          </div>
                        </div>

                        <div className="bg-white w-full">
                          <iframe
                            key={`${activeProgram.id}-${previewRefreshKey}`}
                            title={`${activeProgram.codeId} - ${activeProgram.title}`}
                            srcDoc={activePreviewHtml}
                            sandbox="allow-scripts allow-modals allow-forms"
                            className={`w-full border-0 bg-white ${
                              viewMode === "output"
                                ? "h-[420px] sm:h-[500px]"
                                : "h-[280px] sm:h-[330px]"
                            }`}
                          />
                        </div>
                      </div>
                    )}

                    {/* Source Code Section */}
                    {(viewMode === "split" || viewMode === "code") && (
                      <div className="rounded-xl border border-cyan-500/25 bg-slate-950/90 overflow-hidden">
                        <div className="px-4 py-2.5 bg-slate-900/90 border-b border-cyan-500/20 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-mono text-xs text-cyan-glow">
                            <Code className="w-3.5 h-3.5 shrink-0" />
                            <span>SOURCE CODE</span>
                            <span className="text-[10px] text-slate-400">
                              ({codeLines.length} lines)
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(activeProgram.code, "code")}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-950/80 border border-cyber-border/20 hover:border-cyan-glow/40 text-[10px] font-mono text-slate-300 hover:text-cyan-glow transition-colors cursor-pointer"
                          >
                            {copiedType === "code" ? (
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
                  </>
                )
              )}
            </div>

            {/* Prev / Next Navigation Footer */}
            {viewMode !== "all-outputs" && activeProgram && (
              <div className="px-4 sm:px-6 py-2.5 border-t border-cyber-border/20 bg-slate-950/75 flex items-center justify-between text-xs font-mono">
                <button
                  type="button"
                  disabled={currentIdx <= 0}
                  onClick={() => {
                    if (currentIdx > 0) {
                      setSelectedProgramId(visiblePrograms[currentIdx - 1].id);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/70 border border-cyber-border/20 text-slate-300 hover:text-cyan-glow hover:border-cyan-glow/40 disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>

                <span className="text-slate-400 text-[11px]">
                  Program {currentIdx >= 0 ? currentIdx + 1 : 1} of {visiblePrograms.length}
                </span>

                <button
                  type="button"
                  disabled={currentIdx < 0 || currentIdx >= visiblePrograms.length - 1}
                  onClick={() => {
                    if (currentIdx >= 0 && currentIdx < visiblePrograms.length - 1) {
                      setSelectedProgramId(visiblePrograms[currentIdx + 1].id);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/70 border border-cyber-border/20 text-slate-300 hover:text-cyan-glow hover:border-cyan-glow/40 disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default WebTechProjectsModal;
