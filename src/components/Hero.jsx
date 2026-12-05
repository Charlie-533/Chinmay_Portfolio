import { useState, useRef, useEffect } from "react";
import { Terminal, ArrowRight } from "lucide-react";
import hackerImage from "../assets/cyber_security_hacker.png";

function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animationFrameId;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const characters = "01ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ".split("");
    const fontSize = 14;
    const columns = Math.ceil(canvas.width / fontSize);
    const rainDrops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(2, 4, 10, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00baff";
      ctx.font = `bold ${fontSize}px monospace`;

      for (let i = 0; i < rainDrops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        const x = i * fontSize;
        const y = rainDrops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.15] z-0"
    />
  );
}

function Typewriter({ words, speed = 100, delay = 2000 }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const activeWord = words[currentWordIndex];

    if (isDeleting && currentText === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }, 0);
    } else if (!isDeleting && currentText === activeWord) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length - 1));
      }, speed / 2);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length + 1));
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, speed, delay]);

  return (
    <span className="font-mono text-cyan-glow">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 68;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="min-h-screen pt-24 pb-12 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
      <MatrixRain />
      
      <div className="flex-1 space-y-8 text-left lg:max-w-2xl relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-950/20 border border-cyan-500/25 rounded-full text-cyan-glow text-xs uppercase tracking-widest font-mono shadow-[0_0_15px_rgba(0,186,255,0.1)]">
          <span className="w-2 h-2 rounded-full bg-cyan-glow animate-ping" />
          <span>SYSTEM INITIATED // PORTFOLIO_V1.0</span>
        </div>
        <div className="space-y-4">
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
            Hi, I'm <span className="text-cyan-glow glow-text-cyan font-mono">CHINMAY</span>
          </h1>
          <div className="font-mono text-xl md:text-2xl text-gray-300 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-glow shrink-0" />
            <Typewriter 
              words={["Ethical Hacker", "Cybersecurity Analyst", "Network Security Learner", "Linux Enthusiast"]} 
              speed={100}
              delay={2000}
            />
          </div>
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
            B.Tech in Computer Science student passionate about securing networks, investigating vulnerabilities, and building robust, defense-in-depth security architectures.
          </p>
        </div>

        <div className="flex gap-4 pt-2">
          <button
            onClick={() => scrollToSection("projects")}
            className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-glow hover:from-cyan-glow hover:to-blue-600 text-slate-950 font-bold font-mono text-sm uppercase tracking-wider rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(0,186,255,0.25)] cursor-pointer group"
          >
            Initiate Scan <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="flex items-center gap-2 px-6 py-3.5 bg-transparent border border-cyan-500/40 hover:border-cyan-glow text-cyan-glow hover:shadow-[0_0_15px_rgba(0,186,255,0.15)] hover:bg-cyan-glow/5 font-mono text-sm uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer"
          >
            Establish Link
          </button>
        </div>
      </div>

      <div className="w-full lg:flex-1 flex justify-center items-center relative z-10 max-w-md lg:max-w-none">
        <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
          <div className="absolute inset-0 rounded-full border border-dashed border-cyan-glow/30 animate-[spin_25s_linear_infinite]" />
          <div className="absolute inset-4 rounded-full border-2 border-double border-cyan-glow/20 animate-[spin_15s_linear_infinite_reverse]" />
          <div className="absolute inset-8 rounded-full bg-cyan-glow/5 blur-md" />
          <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-cyan-glow shadow-[0_0_20px_rgba(0,186,255,0.25)] group">
            <img 
              src={hackerImage} 
              alt="Chinmay Cybersecurity Analyst" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div 
              className="absolute inset-x-0 h-1 bg-cyan-glow/75 shadow-[0_0_10px_#00baff] animate-sweep pointer-events-none"
            />
          </div>
          <div className="absolute top-2 right-2 font-mono text-[10px] text-cyan-glow/80 bg-slate-950/80 px-2 py-0.5 border border-cyan-glow/25 rounded backdrop-blur-sm shadow-sm select-none">
            SHIELD: ACTIVE
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;