import { useState } from "react";
import { Mail, ShieldCheck, Send } from "lucide-react";

// Inline Custom Brand Icons
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.45 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const WhatsappIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-11.507c-.124-.208-.493-.332-.985-.578-.491-.246-2.911-1.434-3.362-1.597-.452-.164-.78-.246-1.108.246-.328.492-1.272 1.598-1.559 1.925-.287.327-.574.369-1.066.123-.492-.246-2.08-.767-3.962-2.443-1.464-1.305-2.452-2.917-2.739-3.41-.287-.493-.031-.76.216-1.005.221-.22.492-.575.739-.863.246-.288.328-.492.492-.821.164-.329.082-.615-.041-.861-.124-.246-1.108-2.667-1.519-3.65-.4-.963-.807-.833-1.108-.848-.287-.015-.615-.018-.943-.018-.328 0-.862.123-1.314.615-.452.492-1.725 1.684-1.725 4.102 0 2.42 1.765 4.759 2.011 5.087.246.328 3.475 5.305 8.417 7.443 1.175.508 2.093.812 2.81 1.04.1.032.228.05.313.062.383.057.856.035 1.178-.013.359-.054 1.108-.452 1.263-.867.155-.415.155-.77.109-.848-.046-.078-.172-.123-.663-.369z" />
  </svg>
);

// WhatsApp Configuration
// Replace this with your actual WhatsApp phone number with country code (e.g., "919876543210" for India)
const WHATSAPP_NUMBER = "918975735363";
const EMAIL_ADDRESS = "Mayanechinmay8@gmail.com";

// Web3Forms Configuration (For receiving contact form emails in the background)
// 1. Go to https://web3forms.com/
// 2. Submit your email (Mayanechinmay8@gmail.com) to get a free Access Key.
// 3. Paste your Access Key below:
const WEB3FORMS_ACCESS_KEY = "dacd3ed5-50e6-40c5-86a3-45d7875b9aab";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, transmitting, completed
  const [currentLog, setCurrentLog] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    if (WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
      alert(
        "CONTACT FORM ERROR:\n" +
        "Please generate a free Web3Forms Access Key from https://web3forms.com/ " +
        "and replace \"YOUR_ACCESS_KEY_HERE\" at the top of Contact.jsx (line 33) to receive emails."
      );
      return;
    }

    setStatus("transmitting");
    setCurrentLog("CONNECTING TO EMAIL SERVER...");

    // Simulated transmission logs sequence
    const logSteps = [
      { text: "ESTABLISHING TLS HANDSHAKE...", delay: 400 },
      { text: "ENCRYPTING MESSAGE DATA...", delay: 800 },
      { text: "TRANSMITTING DATA PACKETS...", delay: 1300 }
    ];

    logSteps.forEach((step) => {
      setTimeout(() => {
        setCurrentLog(step.text);
      }, step.delay);
    });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || `Portfolio Message from ${formData.name}`,
          message: formData.message,
          from_name: "Chinmay's Cybersecurity Portfolio"
        })
      });

      const data = await response.json();

      if (data.success) {
        setTimeout(() => {
          setCurrentLog("TRANSMISSION COMPLETE [OK].");
          setTimeout(() => {
            setStatus("completed");
            setFormData({ name: "", email: "", subject: "", message: "" });
            
            // Auto reset loader overlay back to form after 2.5 seconds
            setTimeout(() => {
              setStatus("idle");
              setCurrentLog("");
            }, 2500);
          }, 600);
        }, 1600);
      } else {
        throw new Error(data.message || "Server rejected payload.");
      }
    } catch (error) {
      console.error(error);
      setTimeout(() => {
        alert("Failed to send message: " + error.message);
        setStatus("idle");
        setCurrentLog("");
      }, 1000);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12 text-left">
      {/* Left Side: Contact Channels */}
      <div className="flex-1 space-y-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-950/20 border border-cyan-500/20 rounded-full text-cyan-glow text-xs uppercase tracking-wider font-mono">
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl font-extrabold font-mono tracking-tight text-slate-100 flex items-center gap-2">
            Contact Me
          </h2>
          <p className="text-slate-450 text-sm leading-relaxed font-sans">
            Are you looking for an enthusiastic cybersecurity intern or junior analyst? I would love to hear from you. Send me a message using the form, or connect through my social links below!
          </p>
        </div>

        <div className="space-y-3.5 font-mono text-sm">
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="flex items-center gap-3.5 p-4 bg-slate-950/40 border border-cyber-border/15 hover:border-cyan-glow/30 hover:shadow-[0_0_15px_rgba(0,186,255,0.04)] rounded-xl text-slate-355 hover:text-cyan-glow transition-all duration-300 group"
          >
            <Mail className="w-5 h-5 text-cyan-glow group-hover:scale-110 transition-transform duration-300" />
            <span>{EMAIL_ADDRESS}</span>
          </a>
          <a
            href="https://www.linkedin.com/in/chinmay-mayane-3b8998357"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3.5 p-4 bg-slate-950/40 border border-cyber-border/15 hover:border-purple-glow/30 hover:shadow-[0_0_15px_rgba(0,85,255,0.04)] rounded-xl text-slate-355 hover:text-purple-glow transition-all duration-300 group"
          >
            <LinkedinIcon className="w-5 h-5 text-purple-glow group-hover:scale-110 transition-transform duration-300" />
            <span>linkedin.com/in/chinmay-mayane-3b8998357</span>
          </a>
          <a
            href="https://github.com/Charlie-533"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3.5 p-4 bg-slate-950/40 border border-cyber-border/15 hover:border-cyan-glow/30 hover:shadow-[0_0_15px_rgba(0,186,255,0.04)] rounded-xl text-slate-355 hover:text-cyan-glow transition-all duration-300 group"
          >
            <GithubIcon className="w-5 h-5 text-cyan-glow group-hover:scale-110 transition-transform duration-300" />
            <span>github.com/Charlie-533</span>
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3.5 p-4 bg-slate-950/40 border border-cyber-border/15 hover:border-emerald-glow/30 hover:shadow-[0_0_15px_rgba(0,229,255,0.04)] rounded-xl text-slate-355 hover:text-emerald-glow transition-all duration-300 group"
          >
            <WhatsappIcon className="w-5 h-5 text-emerald-glow group-hover:scale-110 transition-transform duration-300" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <div className="p-4 bg-slate-950/60 border border-cyber-border/20 rounded-xl flex gap-3.5 text-[11px] text-slate-550 font-mono items-center shadow-inner">
          <ShieldCheck className="w-5 h-5 text-cyan-glow animate-pulse shrink-0" />
          <span>Your message is sent securely via a TLS connection.</span>
        </div>
      </div>

      {/* Right Side: Contact Form with overlay loader */}
      <div className="flex-grow lg:col-span-7 glass-panel rounded-xl p-6 md:p-8 flex flex-col justify-between border border-cyber-border/20 relative overflow-hidden">
        {/* Loading Spinner overlay */}
        {status === "transmitting" && (
          <div className="absolute inset-0 bg-black/90 z-20 flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 border-4 border-cyan-glow/20 border-t-cyan-glow rounded-full animate-spin"></div>
            <div className="font-mono text-xs text-cyan-glow text-glow animate-pulse tracking-widest">
              {currentLog}
            </div>
          </div>
        )}

        {/* Success Checkmark overlay */}
        {status === "completed" && (
          <div className="absolute inset-0 bg-black/95 z-20 flex flex-col items-center justify-center space-y-4 text-center px-4">
            <div className="w-12 h-12 rounded-full border-2 border-cyan-glow flex items-center justify-center bg-cyan-glow/10 shadow-[0_0_15px_rgba(0,186,255,0.35)] animate-bounce">
              <ShieldCheck className="w-6 h-6 text-cyan-glow" />
            </div>
            <h3 className="font-mono text-xs text-slate-100 uppercase tracking-widest mt-2 font-bold">MESSAGE SENT</h3>
            <p className="font-mono text-[10px] text-slate-400">Your message was sent successfully.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 text-left flex flex-col justify-between h-full">
          <div className="space-y-5">
            <h3 className="text-base font-bold text-white mb-2 font-mono tracking-wider">
              Send a Message
            </h3>

            {/* Name */}
            <div className="space-y-1.5 font-mono">
              <label className="text-[10px] text-gray-400 flex justify-between font-bold">
                <span>YOUR NAME *</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-cyan-glow text-xs font-semibold select-none">&gt;</span>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-8 pr-4 py-2.5 bg-black/45 border border-cyber-border/20 rounded focus:border-cyan-glow focus:ring-0 focus:outline-none text-white text-xs transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5 font-mono">
              <label className="text-[10px] text-gray-400 flex justify-between font-bold">
                <span>YOUR EMAIL *</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-cyan-glow text-xs font-semibold select-none">&gt;</span>
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-8 pr-4 py-2.5 bg-black/45 border border-cyber-border/20 rounded focus:border-cyan-glow focus:ring-0 focus:outline-none text-white text-xs transition-colors"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-1.5 font-mono">
              <label className="text-[10px] text-gray-400 flex justify-between font-bold">
                <span>SUBJECT</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-cyan-glow text-xs font-semibold select-none">&gt;</span>
                <input
                  type="text"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full pl-8 pr-4 py-2.5 bg-black/45 border border-cyber-border/20 rounded focus:border-cyan-glow focus:ring-0 focus:outline-none text-white text-xs transition-colors"
                />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-1.5 font-mono">
              <label className="text-[10px] text-gray-400 flex justify-between font-bold">
                <span>MESSAGE *</span>
              </label>
              <div className="relative flex items-start">
                <span className="absolute left-3 top-3 text-cyan-glow text-xs font-semibold select-none">&gt;</span>
                <textarea
                  required
                  rows={5}
                  placeholder="Enter message details..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full pl-8 pr-4 py-2.5 bg-black/45 border border-cyber-border/20 rounded focus:border-cyan-glow focus:ring-0 focus:outline-none text-white text-xs transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 py-3.5 font-mono text-[10px] font-bold rounded-lg bg-cyan-glow text-black border border-cyan-glow hover:bg-transparent hover:text-cyan-glow transition-all duration-300 inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(0,186,255,0.2)]"
          >
            <Send className="w-3.5 h-3.5" />
            SEND MESSAGE
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;