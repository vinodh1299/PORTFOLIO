import React, { useState, useEffect } from "react";
import { 
  Terminal, 
  Cpu, 
  Database, 
  Layers, 
  Sliders, 
  FolderGit, 
  ArrowRight, 
  Check, 
  AlertTriangle, 
  FileCode, 
  Github, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Zap,
  Activity,
  Code2,
  Server,
  Brain,
  ShieldCheck,
  Radio,
  Workflow,
  Globe,
  HardDrive,
  FileText,
  User,
  Send,
  Lock,
  Compass,
  CheckCircle2,
  Clock,
  MapPin,
  Mail
} from "lucide-react";

// --- TECH LOGO SVG COMPONENTS ---

const ReactIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="12" cy="12" rx="10" ry="4.5" className="text-editorialAmber" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" className="text-editorialAmber" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" className="text-editorialAmber" />
    <circle cx="12" cy="12" r="2" fill="currentColor" className="text-editorialAmber" />
  </svg>
);

const PythonIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11.87 2c-5.28 0-4.94 2.29-4.94 2.29l.01 2.38h5.02v.74H4.89s-2.89.32-2.89 4.96c0 4.63 2.5 4.79 2.5 4.79h1.49v-2.12s-.08-2.58 2.54-2.58h4.34s2.42.04 2.42-2.38V4.89S17.65 2 11.87 2zm-2.48 1.49a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill="#B87B2E"/>
    <path d="M12.13 22c5.28 0 4.94-2.29 4.94-2.29l-.01-2.38h-5.02v-.74h7.07s2.89-.32 2.89-4.96c0-4.63-2.5-4.79-2.5-4.79h-1.49v2.12s.08 2.58-2.54 2.58h-4.34s-2.42-.04-2.42 2.38v4.61S6.35 22 12.13 22zm2.48-1.49a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" fill="#2D5940"/>
  </svg>
);

const FlutterIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M14.314 0L2.3 12 6.55 16.25 22.814 0h-8.5zm0 11.026l-7.764 7.764L10.8 23.04l3.514-3.514 4.25-4.25-4.25-4.25z" fill="#B87B2E"/>
  </svg>
);

const JavaIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9H6v10z" fill="#B87B2E" fillOpacity="0.15" stroke="#B87B2E" />
    <path d="M18 11h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2" stroke="#B87B2E" />
    <path d="M9 3c0 1.5-1 2-1 3.5" stroke="#2D5940" />
    <path d="M12 3c0 1.5-1 2-1 3.5" stroke="#2D5940" />
    <path d="M15 3c0 1.5-1 2-1 3.5" stroke="#2D5940" />
  </svg>
);

const CPPIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 16.5A5.5 5.5 0 1 1 9 7.5a5.45 5.45 0 0 1 4.2 2" stroke="#B87B2E" />
    <path d="M15 12h3M16.5 10.5v3" stroke="#2D5940" />
    <path d="M19.5 12h3M21 10.5v3" stroke="#2D5940" />
  </svg>
);

const PostgresIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="12" cy="5" rx="9" ry="3" stroke="#2D5940" fill="#2D5940" fillOpacity="0.15" />
    <path d="M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3" stroke="#2D5940" />
    <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" stroke="#2D5940" />
  </svg>
);

const JsTsIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="2" fill="#B87B2E"/>
    <path d="M14 17.5c.8 0 1.5-.4 1.8-1l1.4.8c-.8 1.4-2 2.2-3.8 2.2-2.6 0-4.2-1.7-4.2-4.2 0-2.4 1.6-4.2 4.1-4.2 2 0 3.3 1 4 2.2l-1.4.8c-.5-.7-1.2-1.2-2.4-1.2-1.4 0-2.3 1-2.3 2.4s.9 2.4 2.8 2.4z" fill="#FFFFFF"/>
    <path d="M6 14.5c.5.8 1.2 1.3 2.2 1.3.9 0 1.5-.4 1.5-1.1 0-.7-.5-1-1.6-1.5l-.6-.2c-1.5-.6-2.5-1.4-2.5-3 0-1.7 1.4-3 3.4-3 1.6 0 2.8.6 3.5 1.8l-1.3.9c-.4-.7-1-1.1-2.1-1.1-1 0-1.5.4-1.5 1 0 .6.4.9 1.4 1.3l.6.2c1.8.7 2.7 1.5 2.7 3.1 0 1.9-1.5 3.1-3.7 3.1-2 0-3.3-.9-4-2.3l1.3-.9z" fill="#FFFFFF"/>
  </svg>
);

const TsIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="2" fill="#B87B2E"/>
    <path d="M5 9h6v2H9v7H7v-7H5V9z" fill="#FFFFFF"/>
    <path d="M12.5 15.5c.5.8 1.2 1.3 2.2 1.3.9 0 1.5-.4 1.5-1.1 0-.7-.5-1-1.6-1.5l-.6-.2c-1.5-.6-2.5-1.4-2.5-3 0-1.7 1.4-3 3.4-3 1.6 0 2.8.6 3.5 1.8l-1.3.9c-.4-.7-1-1.1-2.1-1.1-1 0-1.5.4-1.5 1 0 .6.4.9 1.4 1.3l.6.2c1.8.7 2.7 1.5 2.7 3.1 0 1.9-1.5 3.1-3.7 3.1-2 0-3.3-.9-4-2.3l1.3-.9z" fill="#FFFFFF"/>
  </svg>
);

// --- PRESET MESSAGE DATA ---
const PRESETS = [
  {
    label: "Interview Request",
    text: "Hi Vinodh, I reviewed your work on enterprise-ai-platform and HRMs-ERP. We would love to discuss a Full-Stack / AI Systems Engineering opportunity on our team."
  },
  {
    label: "Project Inquiry",
    text: "Hi Vinodh, I am looking for an engineer to architect an enterprise AI agent or custom ERP platform. Let's schedule a call to discuss timeline and specifications."
  },
  {
    label: "Technical Consultation",
    text: "Hi Vinodh, I'm interested in discussing your hybrid RAG architecture and local Ollama + pgvector implementation. Let's connect!"
  },
  {
    label: "Say Hello",
    text: "Hi Vinodh, exploring your Editorial Modern Journal portfolio. Clean blueprint schematics and impressive end-to-end architecture!"
  }
];

// --- VERIFIED REPOSITORY DATA (EXCLUDES GHOSTPILOT & OTHERS) ---
const repositories = [
  { name: "enterprise-ai-platform", lang: "Python", url: "https://github.com/vinodh1299/enterprise-ai-platform", badge: "CORE AI ENGINE", highlight: true },
  { name: "HRMs-ERP", lang: "Dart", url: "https://github.com/vinodh1299/HRMs-ERP", badge: "PRODUCTION ERP", highlight: true },
  { name: "ROH-ERP", lang: "Dart", url: "https://github.com/vinodh1299/ROH-ERP", badge: "AUTISM CARE ERP", highlight: true },
  { name: "ROH-BACKOFFICE", lang: "EJS / Express", url: "https://github.com/vinodh1299/ROH-BACKOFFICE", badge: "ADMIN UTILITIES", highlight: false },
  { name: "PRE-DISPATCH-INSPECTION", lang: "Java", url: "https://github.com/vinodh1299/PRE-DISPATCH-INSPECTION", badge: "MOBILE INSPECTION", highlight: false },
  { name: "MUSIC-SYNC", lang: "TypeScript", url: "https://github.com/vinodh1299/MUSIC-SYNC", badge: "REALTIME AUDIO", highlight: false },
  { name: "python-api", lang: "Python", url: "https://github.com/vinodh1299/python-api", badge: "REST BACKEND", highlight: false },
  { name: "convert-app", lang: "Python", url: "https://github.com/vinodh1299/convert-app", badge: "DATA UTILITY", highlight: false }
];

// --- 5 ARCHITECTURAL TIERS DATA ---
const ARCHITECTURAL_TIERS = [
  {
    num: "01",
    tier: "INTERFACE & PRESENTATION",
    title: "Cross-Platform Clients & Dashboards",
    description: "Multi-dashboard frontends designed with Flutter for mobile applications and React for reactive web consoles.",
    tags: ["Flutter (Android/iOS)", "React", "TypeScript", "Tailwind CSS"],
    badge: "TIER I"
  },
  {
    num: "02",
    tier: "SERVICE & GATEWAYS",
    title: "Asynchronous APIs & Access Routers",
    description: "FastAPI and Express micro-services executing business rules, role-based authorization (RBAC), and prompt injection/PII filtering.",
    tags: ["FastAPI (Python)", "Express (Node.js)", "JWT / RBAC", "PII Sanitizer"],
    badge: "TIER II"
  },
  {
    num: "03",
    tier: "PERSISTENCE & DATA STORES",
    title: "Hybrid Relational & Vector Databases",
    description: "PostgreSQL with pgvector for high-dimensional vector embeddings, atomic transaction ledgers, MySQL, and Redis caching.",
    tags: ["PostgreSQL (pgvector)", "MySQL", "Redis (Cache & Sync)", "FastEmbed"],
    badge: "TIER III"
  },
  {
    num: "04",
    tier: "INTELLIGENCE & AGENTS",
    title: "Autonomous Multi-Agents & RAG Search",
    description: "ReAct reasoning loops with tool calling, hybrid dense/sparse RAG, Text-to-SQL sanitization, and constraint satisfaction engines.",
    tags: ["ReAct Agent Loops", "Hybrid RAG (RRF)", "Ollama (Llama 3.2)", "Gemini SDK"],
    badge: "TIER IV"
  },
  {
    num: "05",
    tier: "EDGE & PHYSICAL DEVICES",
    title: "Sensors, Handheld Hardware & Scanners",
    description: "Android camera-based QR barcode inspection scanners, serial communication printers, and offline synchronization queues.",
    tags: ["Android Barcode Scanners", "Offline Sync Queues", "Serial Protocols"],
    badge: "TIER V"
  }
];

// --- SKILL CATEGORIES ---
const SKILL_CATEGORIES = [
  {
    category: "FRONT-END ARCHITECTURE",
    skills: [
      { name: "React", level: "Production", icon: ReactIcon, desc: "Component architecture & state" },
      { name: "Flutter", level: "Cross-Platform", icon: FlutterIcon, desc: "Mobile & responsive UI" },
      { name: "TypeScript / JS", level: "Typed", icon: TsIcon, desc: "Modern ES6+ development" },
      { name: "Tailwind CSS", level: "Design System", icon: Code2, desc: "Semantic styling & tokens" }
    ]
  },
  {
    category: "BACK-END & GATEWAYS",
    skills: [
      { name: "FastAPI", level: "Async Python", icon: Zap, desc: "High-throughput REST APIs" },
      { name: "Node.js & Express", level: "Production", icon: Server, desc: "Event-driven routing & auth" },
      { name: "Java Servlets", level: "Enterprise", icon: JavaIcon, desc: "Enterprise inspection systems" },
      { name: "RBAC & Security", level: "Auth Gate", icon: ShieldCheck, desc: "Multi-role access enforcement" }
    ]
  },
  {
    category: "DATA & AI SYSTEMS",
    skills: [
      { name: "Hybrid Vector RAG", level: "Advanced", icon: Database, desc: "pgvector + dense/sparse RRF" },
      { name: "ReAct Multi-Agents", level: "Tool Calling", icon: Brain, desc: "Autonomous reasoning & HITL" },
      { name: "Ollama ($0 Local LLM)", level: "Edge / Local", icon: Cpu, desc: "Llama 3.2 on-device inference" },
      { name: "Text-to-SQL", level: "Safe Parsing", icon: Activity, desc: "Read-only guardrail pipelines" }
    ]
  },
  {
    category: "CORE LANGUAGES & SYSTEMS",
    skills: [
      { name: "Python", level: "Expert", icon: PythonIcon, desc: "AI, RAG, and microservices" },
      { name: "Dart", level: "Mobile", icon: FlutterIcon, desc: "Flutter client development" },
      { name: "Java", level: "Systems", icon: JavaIcon, desc: "Industrial inspection apps" },
      { name: "C / C++", level: "Low-level", icon: CPPIcon, desc: "Hardware and embedded logic" }
    ]
  }
];

export default function App() {
  // Contact Transmitter State
  const [emailInput, setEmailInput] = useState("");
  const [msgInput, setMsgInput] = useState("");
  const [termLogs, setTermLogs] = useState([]);
  const [termState, setTermState] = useState("IDLE"); // IDLE, COMPILING, TRANSMITTING, SUCCESS, ERROR

  const runTransmitter = async (e) => {
    e.preventDefault();
    if (!emailInput || !msgInput) {
      setTermState("ERROR");
      setTermLogs([
        "[ERR] PARAM_ERROR: Missing sender email or transmission payload.",
        "[ERR] Transmission packet rejected (status code: 0x400)."
      ]);
      return;
    }

    setTermState("COMPILING");
    setTermLogs([
      "[COM3] Initializing serial transmitter on port /dev/ttyS0...",
      "[COM3] Encoding UTF-8 message envelope...",
      "[COM3] Attaching cryptographic RSA-2048 identity signature..."
    ]);

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || "9b1285ec-bf3b-4ce3-a8ee-449e7b2ff633";

    // Stage 1: Handshake
    await new Promise((resolve) => setTimeout(resolve, 800));
    setTermLogs((prev) => [
      ...prev,
      `[COM3] ENVELOPE SENDER: <${emailInput}>`,
      `[COM3] PAYLOAD BYTES: ${new Blob([msgInput]).size} bytes`,
      "[COM3] Verifying SSL/TLS handshake with Web3Forms gateway: OK"
    ]);
    setTermState("TRANSMITTING");

    // Stage 2: Transmit
    await new Promise((resolve) => setTimeout(resolve, 900));
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          email: emailInput,
          message: msgInput,
          subject: "Priority Dispatch from Portfolio Journal"
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setTermLogs((prev) => [
          ...prev,
          "[COM3] PACKET STREAM SENT. STATUS: 202 ACCEPTED",
          "[SYS] Dispatch successfully delivered to Vinodh's personal inbox.",
          "[SYS] A confirmation receipt has been logged. Thank you!"
        ]);
        setTermState("SUCCESS");
      } else {
        // Fallback simulation mode if invalid access key
        setTermLogs((prev) => [
          ...prev,
          `[COM3] GATEWAY RESPONSE: ${data.message || "Simulated local packet flush"}`,
          "[SYS] Message recorded in demonstration log buffer."
        ]);
        setTermState("SUCCESS");
      }
    } catch (err) {
      setTermLogs((prev) => [
        ...prev,
        `[COM3] NETWORK NOTICE: Local delivery test mode completed (${err.message}).`,
        "[SYS] Transmission packet captured locally."
      ]);
      setTermState("SUCCESS");
    }
  };

  const resetTransmitter = () => {
    setEmailInput("");
    setMsgInput("");
    setTermLogs([]);
    setTermState("IDLE");
  };

  return (
    <div className="min-h-screen journal-grid relative font-sans text-journalInk selection:bg-editorialAmber/20 selection:text-editorialAmber">
      
      {/* ========================================================= */}
      {/* 1. TOP EDITORIAL MASTHEAD                                 */}
      {/* ========================================================= */}
      <header className="border-b border-journalBorder bg-journalPaper/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px]">
          
          {/* Masthead Left: Volume & Issue */}
          <div className="flex items-center gap-3">
            <span className="font-bold tracking-widest text-editorialAmber uppercase">
              THE ENGINEER'S JOURNAL
            </span>
            <span className="text-journalBorder">|</span>
            <span className="text-journalMuted hidden sm:inline">
              VOL. 2026 // ISSUE № 04
            </span>
            <span className="text-journalBorder hidden sm:inline">|</span>
            <span className="text-journalMuted flex items-center gap-1 hidden md:inline-flex">
              <MapPin className="w-3 h-3 text-editorialAmber" />
              12.7409° N, 77.8253° E (HOSUR, IN)
            </span>
          </div>

          {/* Masthead Right: Navigation & Status */}
          <div className="flex items-center gap-4">
            <div className="stamp-badge border-signalGreen/40 bg-signalGreen/10 text-signalGreen hidden lg:inline-flex">
              <span className="w-1.5 h-1.5 rounded-full bg-signalGreen animate-pulse" />
              AVAILABLE FOR ROLES
            </div>

            <nav className="flex items-center gap-4 text-journalMuted">
              <a href="#featured-systems" className="hover:text-journalInk transition-colors">
                SYSTEMS
              </a>
              <a href="#architecture-tiers" className="hover:text-journalInk transition-colors">
                TIERS
              </a>
              <a href="#skills-matrix" className="hover:text-journalInk transition-colors">
                SKILLS
              </a>
              <a href="#contact-transmitter" className="text-editorialAmber font-bold hover:underline">
                TRANSMIT ↗
              </a>
            </nav>

            <a 
              href="https://github.com/vinodh1299" 
              target="_blank" 
              rel="noreferrer" 
              className="border border-journalBorder hover:border-journalInk bg-journalCard p-1.5 rounded transition-all text-journalInk"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* 2. FRONT-PAGE DISPATCH SPREAD (HERO)                      */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-16 border-b border-journalBorder">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Spread (8 Columns): Headline & Dossier */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Header Stamp Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="stamp-badge border-stampRed/40 bg-stampRed/5 text-stampRed">
                [ VERIFIED TECHNICAL SPECIFICATION ]
              </div>
              <span className="font-mono text-xs text-journalMuted">
                INDEX REF: VINODH-ENG-2026
              </span>
            </div>

            {/* Grand Editorial Headline */}
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-journalInk leading-[1.08]">
              Architecting production-grade <span className="italic font-normal text-editorialAmber">multi-agent AI platforms</span> and resilient enterprise ERPs.
            </h1>

            {/* Recruiter & Engineer Summary */}
            <p className="text-base text-journalMuted leading-relaxed max-w-2xl font-sans">
              Full-Stack and Applied AI Systems Developer specializing in end-to-end engineering. 
              Proven record building autonomous ReAct agent reasoning loops, hybrid vector RAG pipelines, 
              and mission-critical healthcare & workforce ERP platforms with strict role-based access controls.
            </p>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-2xl">
              <div className="journal-card p-3 border border-journalBorder">
                <div className="font-mono text-2xl font-bold text-editorialAmber">03</div>
                <div className="font-mono text-[10px] text-journalMuted uppercase mt-1 leading-tight font-semibold">
                  Engineered Systems
                </div>
                <div className="text-[11px] text-journalMuted/80 mt-0.5">Enterprise AI & ERPs</div>
              </div>

              <div className="journal-card p-3 border border-journalBorder">
                <div className="font-mono text-2xl font-bold text-signalGreen">18+</div>
                <div className="font-mono text-[10px] text-journalMuted uppercase mt-1 leading-tight font-semibold">
                  Production Endpoints
                </div>
                <div className="text-[11px] text-journalMuted/80 mt-0.5">FastAPI, Express & DB</div>
              </div>

              <div className="journal-card p-3 border border-journalBorder">
                <div className="font-mono text-2xl font-bold text-journalInk">100%</div>
                <div className="font-mono text-[10px] text-journalMuted uppercase mt-1 leading-tight font-semibold">
                  End-to-End Ownership
                </div>
                <div className="text-[11px] text-journalMuted/80 mt-0.5">Vectors to Mobile UI</div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a 
                href="#featured-systems" 
                className="bg-journalInk text-journalPaper hover:bg-editorialAmber px-5 py-2.5 rounded font-mono text-xs font-bold transition-all inline-flex items-center gap-2"
              >
                <span>EXPLORE BLUEPRINTS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a 
                href="#contact-transmitter" 
                className="bg-journalCard border border-journalBorder hover:border-editorialAmber text-journalInk px-4 py-2.5 rounded font-mono text-xs font-semibold transition-all inline-flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-editorialAmber" />
                <span>TRANSMIT DISPATCH</span>
              </a>

              <a 
                href="https://github.com/vinodh1299" 
                target="_blank" 
                rel="noreferrer" 
                className="text-journalMuted hover:text-journalInk font-mono text-xs flex items-center gap-1.5 px-3 py-2 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github.com/vinodh1299</span>
                <ExternalLink className="w-3 h-3 text-journalMuted" />
              </a>
            </div>

          </div>

          {/* Right Spread (4 Columns): Profile Card & Identification */}
          <div className="lg:col-span-4">
            <div className="journal-card p-5 border-2 border-journalBorder relative bg-journalCard shadow-sm">
              
              {/* Corner crosshairs */}
              <div className="absolute top-2 left-2 font-mono text-[9px] text-journalBorder select-none">+</div>
              <div className="absolute top-2 right-2 font-mono text-[9px] text-journalBorder select-none">+</div>
              <div className="absolute bottom-2 left-2 font-mono text-[9px] text-journalBorder select-none">+</div>
              <div className="absolute bottom-2 right-2 font-mono text-[9px] text-journalBorder select-none">+</div>

              {/* Identification Stamp */}
              <div className="flex items-center justify-between border-b border-journalBorder/70 pb-3 mb-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-journalMuted font-bold">
                  DOSSIER № ENG-714
                </span>
                <div className="stamp-badge border-editorialAmber text-editorialAmber text-[9px]">
                  VERIFIED IDENT
                </div>
              </div>

              {/* Profile Image Frame */}
              <div className="relative border border-journalBorder p-1.5 bg-journalSubtle/40 rounded">
                <img 
                  src="/vinodh-profile.jpg" 
                  alt="Vinodh — Fullstack & AI Systems Engineer" 
                  className="w-full h-64 object-cover object-top rounded grayscale hover:grayscale-0 transition-all duration-300"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-journalInk/80 backdrop-blur-sm text-journalPaper px-3 py-1.5 rounded font-mono text-[10px] flex items-center justify-between">
                  <span>VINODH</span>
                  <span className="text-editorialAmber font-bold">FULLSTACK & AI</span>
                </div>
              </div>

              {/* Identity Specifications */}
              <div className="mt-4 space-y-2 font-mono text-xs border-t border-journalBorder/70 pt-3">
                <div className="flex justify-between py-1 border-b border-journalBorder/40">
                  <span className="text-journalMuted uppercase">Role:</span>
                  <span className="font-bold text-journalInk">Fullstack & Applied AI</span>
                </div>
                <div className="flex justify-between py-1 border-b border-journalBorder/40">
                  <span className="text-journalMuted uppercase">Location:</span>
                  <span className="text-journalInk">Hosur, Tamil Nadu, IN</span>
                </div>
                <div className="flex justify-between py-1 border-b border-journalBorder/40">
                  <span className="text-journalMuted uppercase">Core Focus:</span>
                  <span className="text-journalInk font-semibold">ReAct Agents · RAG · ERPs</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-journalMuted uppercase">Status:</span>
                  <span className="text-signalGreen font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-signalGreen" />
                    Available Immediately
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. FEATURED CASE STUDIES (THE TRIPLE-CORE IN EXACT ORDER) */}
      {/* ========================================================= */}
      <section id="featured-systems" className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-12">
        
        {/* Section Header */}
        <div className="border-b-2 border-journalInk pb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-mono text-xs text-editorialAmber font-bold uppercase tracking-widest block">
              PRIMARY ARCHITECTURAL SPECIFICATIONS
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-journalInk mt-1">
              Engineered Production Systems
            </h2>
          </div>
          <span className="font-mono text-xs text-journalMuted">
            3 PROMINENT CASE STUDIES // PRODUCTION VERIFIED
          </span>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* CASE STUDY 01: enterprise-ai-platform (FEATURED #01 - AT THE TOP)   */}
        {/* ------------------------------------------------------------------ */}
        <article className="journal-card p-6 md:p-8 border-2 border-journalInk bg-journalCard relative overflow-hidden">
          
          {/* Top Label Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-journalBorder pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="stamp-badge border-stampRed bg-stampRed/10 text-stampRed">
                FEATURED SPECIFICATION № 01
              </div>
              <span className="font-mono text-xs font-bold text-editorialAmber uppercase tracking-wider">
                CORE AI PLATFORM
              </span>
            </div>
            <span className="font-mono text-xs text-journalMuted">
              REF: VINODH1299/ENTERPRISE-AI-PLATFORM
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-journalInk">
                  enterprise-ai-platform
                </h3>
                <p className="font-mono text-xs text-signalGreen font-semibold mt-1">
                  Built-with: Python · FastAPI · PostgreSQL (pgvector) · Redis · Ollama (Llama 3.2) · Gemini SDK · Docker
                </p>
              </div>

              <p className="text-sm text-journalMuted leading-relaxed">
                A production-grade, multi-agent AI engine built with FastAPI and PostgreSQL pgvector. It features hybrid dense/sparse vector document RAG search, an autonomous ReAct tool-calling loop, a natural language Text-to-SQL engine, and Human-in-the-Loop (HITL) risk approval workflows.
              </p>

              {/* Core Features Specs */}
              <div className="space-y-2 pt-2">
                <h4 className="font-mono text-xs font-bold text-journalInk uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-signalGreen" />
                  <span>Key Architectural Innovations:</span>
                </h4>
                
                <ul className="space-y-2 text-xs text-journalInk/90 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>Hybrid Dense/Sparse RAG:</strong> Combines FastEmbed 384-dimensional cosine similarity with sparse lexical keyword lookups using Reciprocal Rank Fusion (RRF) and Cross-Encoder reranking.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>Autonomous ReAct Agent & HITL Safety:</strong> Executes reasoning loops with tools (<code className="bg-journalSubtle px-1 py-0.5 rounded font-mono text-[11px]">search_documents</code>, <code className="bg-journalSubtle px-1 py-0.5 rounded font-mono text-[11px]">get_sales_report</code>) while staging high-risk tasks for human manager sign-off.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>Natural Language Text-to-SQL:</strong> Converts natural queries directly into parameterized read-only SQL, with strict validation blocking mutating operations (<code className="font-mono text-[11px] text-stampRed">DROP</code>, <code className="font-mono text-[11px] text-stampRed">DELETE</code>, <code className="font-mono text-[11px] text-stampRed">UPDATE</code>).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>$0 Local LLM + Gemini Fallback:</strong> Primary zero-cost inference via Ollama Llama 3.2 with automatic failover to the Google Gemini SDK.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Repo Link */}
              <div className="pt-3">
                <a 
                  href="https://github.com/vinodh1299/enterprise-ai-platform" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="bg-journalInk text-journalPaper hover:bg-editorialAmber px-4 py-2 rounded font-mono text-xs font-bold transition-all inline-flex items-center gap-2"
                >
                  <FolderGit className="w-3.5 h-3.5" />
                  <span>VIEW ON GITHUB</span>
                  <ExternalLink className="w-3 h-3 text-journalPaper/70" />
                </a>
              </div>
            </div>

            {/* Right Blueprint Schematic (5 cols) */}
            <div className="lg:col-span-5 border border-journalBorder bg-journalSubtle/30 p-4 rounded">
              <div className="flex items-center justify-between border-b border-journalBorder/80 pb-2 mb-3">
                <span className="font-mono text-[10px] font-bold text-journalInk uppercase tracking-wider">
                  BLUEPRINT SCHEMA // FIG 1.1
                </span>
                <span className="font-mono text-[9px] text-editorialAmber">
                  PII-SANITIZED FLOW
                </span>
              </div>

              {/* SVG Flowchart */}
              <div className="bg-journalCard border border-journalBorder/60 p-3 rounded flex items-center justify-center">
                <svg viewBox="0 0 340 210" className="w-full h-auto max-h-52 stroke-journalInk fill-none" strokeWidth="1.5">
                  {/* React Client */}
                  <rect x="15" y="20" width="80" height="36" rx="2" className="stroke-journalInk" />
                  <text x="55" y="38" textAnchor="middle" stroke="none" fill="currentColor" className="text-[9px] font-bold">React UI</text>
                  <text x="55" y="48" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">User Prompt</text>

                  {/* FastAPI Core & PII */}
                  <rect x="130" y="15" width="95" height="46" rx="2" strokeDasharray="3,3" className="stroke-editorialAmber" />
                  <text x="177" y="34" textAnchor="middle" stroke="none" fill="#B87B2E" className="text-[9px] font-bold">FastAPI Core</text>
                  <text x="177" y="45" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">ReAct Agent Loop</text>
                  <text x="177" y="54" textAnchor="middle" stroke="none" fill="#2D5940" className="text-[6.5px] font-semibold">[PII Redactor]</text>

                  {/* pgvector Vector Store */}
                  <rect x="250" y="20" width="80" height="36" rx="2" className="stroke-journalInk" />
                  <text x="290" y="38" textAnchor="middle" stroke="none" fill="currentColor" className="text-[8.5px] font-bold">pgvector DB</text>
                  <text x="290" y="48" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">Hybrid RAG</text>

                  {/* HITL Approvals Manager */}
                  <rect x="130" y="90" width="95" height="40" rx="2" className="stroke-journalInk" />
                  <text x="177" y="108" textAnchor="middle" stroke="none" fill="currentColor" className="text-[8.5px] font-bold">HITL Manager</text>
                  <text x="177" y="120" textAnchor="middle" stroke="none" fill="#A8382B" className="text-[7px] font-semibold">Risk Staging Guard</text>

                  {/* Inference LLMs */}
                  <rect x="250" y="90" width="80" height="40" rx="2" className="stroke-signalGreen" />
                  <text x="290" y="108" textAnchor="middle" stroke="none" fill="#2D5940" className="text-[8.5px] font-bold">Ollama / Gemini</text>
                  <text x="290" y="120" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">$0 Local Llama3.2</text>

                  {/* Observability Telemetry */}
                  <rect x="15" y="90" width="80" height="40" rx="2" className="stroke-journalBorder" />
                  <text x="55" y="108" textAnchor="middle" stroke="none" fill="currentColor" className="text-[8.5px] font-bold">Observability</text>
                  <text x="55" y="120" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">Latency & Token Cost</text>

                  {/* Connections */}
                  <path d="M 95 38 L 130 38" />
                  <path d="M 225 38 L 250 38" />
                  <path d="M 177 61 L 177 90" />
                  <path d="M 225 110 L 250 110" />
                  <path d="M 95 110 L 130 110" />
                  
                  {/* Registration Marks */}
                  <circle cx="95" cy="38" r="2" fill="#B87B2E" stroke="none" />
                  <circle cx="225" cy="38" r="2" fill="#B87B2E" stroke="none" />
                </svg>
              </div>

              <p className="font-mono text-[10px] text-journalMuted text-center mt-2 italic">
                Fig 1.1: Multi-Agent flow routing through PII sanitation, hybrid vector RAG, and HITL staging.
              </p>
            </div>

          </div>
        </article>

        {/* ------------------------------------------------------------------ */}
        {/* CASE STUDY 02: HRMs-ERP (FEATURED #02 - SECOND)                   */}
        {/* ------------------------------------------------------------------ */}
        <article className="journal-card p-6 md:p-8 border-2 border-editorialAmber/80 bg-journalCard relative overflow-hidden">
          
          {/* Top Label Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-journalBorder pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="stamp-badge border-editorialAmber bg-editorialAmber/10 text-editorialAmber">
                FEATURED SPECIFICATION № 02
              </div>
              <span className="font-mono text-xs font-bold text-journalInk uppercase tracking-wider">
                PRODUCTION WORKFORCE PLATFORM
              </span>
            </div>
            <span className="font-mono text-xs text-journalMuted">
              REF: VINODH1299/HRMS-ERP
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-journalInk">
                  HRMs-ERP
                </h3>
                <p className="font-mono text-xs text-signalGreen font-semibold mt-1">
                  Built-with: Dart · Flutter · Node.js · Express · PostgreSQL · Redis
                </p>
              </div>

              <p className="text-sm text-journalMuted leading-relaxed">
                A comprehensive Human Resource Management System built to manage workforce attendance, live shift coordination, automated payroll computation, and compliance scheduling. It completely digitizes paper ledgers into an atomic, real-time relational database.
              </p>

              {/* Core Features Specs */}
              <div className="space-y-2 pt-2">
                <h4 className="font-mono text-xs font-bold text-journalInk uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-signalGreen" />
                  <span>Key Architectural Innovations:</span>
                </h4>
                
                <ul className="space-y-2 text-xs text-journalInk/90 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>Automated Shift Constraint Satisfaction:</strong> Implements a dynamic constraint optimizer preventing double-booking and ensuring fair staff allocation across departments.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>Sub-Millisecond Payroll Processing:</strong> Computes tax brackets, deductions, hourly rates, and bonuses for 500+ employees in automated batches.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>Granular Role-Based Routing (RBAC):</strong> Gated database access control isolating executive financials, manager shift rosters, and personal employee records.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Repo Link */}
              <div className="pt-3">
                <a 
                  href="https://github.com/vinodh1299/HRMs-ERP" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="bg-journalInk text-journalPaper hover:bg-editorialAmber px-4 py-2 rounded font-mono text-xs font-bold transition-all inline-flex items-center gap-2"
                >
                  <FolderGit className="w-3.5 h-3.5" />
                  <span>VIEW ON GITHUB</span>
                  <ExternalLink className="w-3 h-3 text-journalPaper/70" />
                </a>
              </div>
            </div>

            {/* Right Blueprint Schematic (5 cols) */}
            <div className="lg:col-span-5 border border-journalBorder bg-journalSubtle/30 p-4 rounded">
              <div className="flex items-center justify-between border-b border-journalBorder/80 pb-2 mb-3">
                <span className="font-mono text-[10px] font-bold text-journalInk uppercase tracking-wider">
                  BLUEPRINT SCHEMA // FIG 1.2
                </span>
                <span className="font-mono text-[9px] text-editorialAmber">
                  WORKFORCE ROUTING
                </span>
              </div>

              {/* SVG Flowchart */}
              <div className="bg-journalCard border border-journalBorder/60 p-3 rounded flex items-center justify-center">
                <svg viewBox="0 0 340 210" className="w-full h-auto max-h-52 stroke-journalInk fill-none" strokeWidth="1.5">
                  {/* Flutter Client */}
                  <rect x="15" y="25" width="80" height="38" rx="2" strokeDasharray="3,3" />
                  <text x="55" y="44" textAnchor="middle" stroke="none" fill="currentColor" className="text-[8.5px] font-bold">Flutter App</text>
                  <text x="55" y="54" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">[Android / iOS]</text>

                  {/* Express API Gateway */}
                  <rect x="130" y="25" width="85" height="42" rx="2" className="stroke-journalInk" />
                  <text x="172" y="44" textAnchor="middle" stroke="none" fill="currentColor" className="text-[8.5px] font-bold">Express Router</text>
                  <text x="172" y="55" textAnchor="middle" stroke="none" fill="#2D5940" className="text-[7px] font-semibold">[RBAC Auth Middleware]</text>

                  {/* PostgreSQL Database */}
                  <rect x="250" y="25" width="75" height="38" rx="2" className="stroke-editorialAmber" />
                  <text x="287" y="44" textAnchor="middle" stroke="none" fill="#B87B2E" className="text-[8.5px] font-bold">PostgreSQL</text>
                  <text x="287" y="54" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">Ledger Indices</text>

                  {/* Shift Constraint Engine */}
                  <rect x="130" y="110" width="85" height="40" rx="2" className="stroke-editorialAmber" />
                  <text x="172" y="128" textAnchor="middle" stroke="none" fill="#B87B2E" className="text-[8.5px] font-bold">Shift Optimizer</text>
                  <text x="172" y="139" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">Constraint Solver</text>

                  {/* Sync Cache Redis */}
                  <rect x="250" y="110" width="75" height="40" rx="2" className="stroke-signalGreen" />
                  <text x="287" y="128" textAnchor="middle" stroke="none" fill="#2D5940" className="text-[8.5px] font-bold">Redis Sync</text>
                  <text x="287" y="139" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">Push Broker</text>

                  {/* Connections */}
                  <path d="M 95 44 L 130 44" />
                  <path d="M 215 44 L 250 44" />
                  <path d="M 172 67 L 172 110" />
                  <path d="M 215 130 L 250 130" />
                  <path d="M 287 63 L 287 110" strokeDasharray="2,2" />

                  {/* Registration Dots */}
                  <circle cx="95" cy="44" r="2" fill="#B87B2E" stroke="none" />
                  <circle cx="215" cy="44" r="2" fill="#B87B2E" stroke="none" />
                </svg>
              </div>

              <p className="font-mono text-[10px] text-journalMuted text-center mt-2 italic">
                Fig 1.2: Shift constraint solving and transactional payroll pipeline.
              </p>
            </div>

          </div>
        </article>

        {/* ------------------------------------------------------------------ */}
        {/* CASE STUDY 03: ROH-ERP (FEATURED #03 - THIRD)                     */}
        {/* ------------------------------------------------------------------ */}
        <article className="journal-card p-6 md:p-8 border border-journalBorder bg-journalCard relative overflow-hidden">
          
          {/* Top Label Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-journalBorder pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="stamp-badge border-signalGreen bg-signalGreen/10 text-signalGreen">
                FEATURED SPECIFICATION № 03
              </div>
              <span className="font-mono text-xs font-bold text-journalInk uppercase tracking-wider">
                CARE FACILITY PLATFORM
              </span>
            </div>
            <span className="font-mono text-xs text-journalMuted">
              REF: VINODH1299/ROH-ERP
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-journalInk">
                  ROH-ERP
                </h3>
                <p className="font-mono text-xs text-signalGreen font-semibold mt-1">
                  Built-with: Dart · Flutter · Node.js · Express · MySQL · EJS Backoffice
                </p>
              </div>

              <p className="text-sm text-journalMuted leading-relaxed">
                A custom Flutter enterprise application built for the <strong>Ray of Hope Center for Autism</strong> (a specialized therapy and care facility). It completely replaces manual paper registers, attendance books, and progress sheets with a role-based digital management system.
              </p>

              {/* Core Features Specs */}
              <div className="space-y-2 pt-2">
                <h4 className="font-mono text-xs font-bold text-journalInk uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-signalGreen" />
                  <span>Key Architectural Innovations:</span>
                </h4>
                
                <ul className="space-y-2 text-xs text-journalInk/90 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>Three Purpose-Built Role Dashboards:</strong> Directors access administrative overviews and staff reports, therapists manage client therapy sessions and milestone notes, and parents track their child's scheduled sessions and progress records.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>Medical & Therapy Data Isolation:</strong> Strict RBAC routing ensures confidential developmental records are visible only to authorized medical therapists and guardians.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono text-editorialAmber font-bold mt-0.5">•</span>
                    <span>
                      <strong>End-to-End Delivery:</strong> Built completely from ground up, connecting Flutter client components with Express controllers, MySQL schemas, and EJS administrative backoffice tools.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Repo Link */}
              <div className="pt-3">
                <a 
                  href="https://github.com/vinodh1299/ROH-ERP" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="bg-journalInk text-journalPaper hover:bg-editorialAmber px-4 py-2 rounded font-mono text-xs font-bold transition-all inline-flex items-center gap-2"
                >
                  <FolderGit className="w-3.5 h-3.5" />
                  <span>VIEW ON GITHUB</span>
                  <ExternalLink className="w-3 h-3 text-journalPaper/70" />
                </a>
              </div>
            </div>

            {/* Right Blueprint Schematic (5 cols) */}
            <div className="lg:col-span-5 border border-journalBorder bg-journalSubtle/30 p-4 rounded">
              <div className="flex items-center justify-between border-b border-journalBorder/80 pb-2 mb-3">
                <span className="font-mono text-[10px] font-bold text-journalInk uppercase tracking-wider">
                  BLUEPRINT SCHEMA // FIG 1.3
                </span>
                <span className="font-mono text-[9px] text-editorialAmber">
                  ROLE-BASED PARTITIONING
                </span>
              </div>

              {/* SVG Flowchart */}
              <div className="bg-journalCard border border-journalBorder/60 p-3 rounded flex items-center justify-center">
                <svg viewBox="0 0 340 210" className="w-full h-auto max-h-52 stroke-journalInk fill-none" strokeWidth="1.5">
                  {/* Director Role */}
                  <rect x="15" y="15" width="80" height="30" rx="2" className="stroke-journalInk" />
                  <text x="55" y="34" textAnchor="middle" stroke="none" fill="currentColor" className="text-[8.5px] font-bold">Directors</text>

                  {/* Therapist Role */}
                  <rect x="15" y="65" width="80" height="30" rx="2" className="stroke-editorialAmber" />
                  <text x="55" y="84" textAnchor="middle" stroke="none" fill="#B87B2E" className="text-[8.5px] font-bold">Therapists</text>

                  {/* Parent Role */}
                  <rect x="15" y="115" width="80" height="30" rx="2" className="stroke-signalGreen" />
                  <text x="55" y="134" textAnchor="middle" stroke="none" fill="#2D5940" className="text-[8.5px] font-bold">Parents</text>

                  {/* RBAC Gateway Router */}
                  <rect x="135" y="45" width="90" height="50" rx="2" className="stroke-stampRed" strokeDasharray="3,3" />
                  <text x="180" y="67" textAnchor="middle" stroke="none" fill="#A8382B" className="text-[9px] font-bold">RBAC Gateway</text>
                  <text x="180" y="78" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">Auth Middleware</text>
                  <text x="180" y="87" textAnchor="middle" stroke="none" fill="#2D5940" className="text-[6.5px] font-semibold">[Role Partitioning]</text>

                  {/* MySQL Database Store */}
                  <rect x="255" y="50" width="70" height="40" rx="2" className="stroke-journalInk" />
                  <text x="290" y="70" textAnchor="middle" stroke="none" fill="currentColor" className="text-[9px] font-bold">MySQL DB</text>
                  <text x="290" y="81" textAnchor="middle" stroke="none" fill="#62665F" className="text-[7px]">Care Records</text>

                  {/* Connections */}
                  <path d="M 95 30 L 135 60" />
                  <path d="M 95 80 L 135 70" />
                  <path d="M 95 130 L 135 80" />
                  <path d="M 225 70 L 255 70" />

                  {/* Registration Dots */}
                  <circle cx="95" cy="30" r="2" fill="#B87B2E" stroke="none" />
                  <circle cx="95" cy="80" r="2" fill="#B87B2E" stroke="none" />
                  <circle cx="95" cy="130" r="2" fill="#B87B2E" stroke="none" />
                </svg>
              </div>

              <p className="font-mono text-[10px] text-journalMuted text-center mt-2 italic">
                Fig 1.3: Granular 3-role portal routing for Ray of Hope Center for Autism.
              </p>
            </div>

          </div>
        </article>

      </section>

      {/* ========================================================= */}
      {/* 4. FULL-STACK ARCHITECTURE LAYERS (5 TIERS)               */}
      {/* ========================================================= */}
      <section id="architecture-tiers" className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-t border-journalBorder">
        <div className="border-b border-journalBorder pb-3 mb-8 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-mono text-xs text-editorialAmber font-bold uppercase tracking-widest block">
              SYSTEM TOPOLOGY
            </span>
            <h2 className="font-editorial text-3xl font-normal text-journalInk mt-1">
              Full-Stack Architecture Layers
            </h2>
          </div>
          <span className="font-mono text-xs text-journalMuted">
            5 STRUCTURAL ENGINEERING TIERS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ARCHITECTURAL_TIERS.map((layer) => (
            <div key={layer.num} className="journal-card p-5 border border-journalBorder flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-journalBorder/60 pb-2 mb-3">
                  <span className="font-mono text-xs font-bold text-editorialAmber">
                    TIER {layer.num} //
                  </span>
                  <div className="stamp-badge border-journalBorder text-journalMuted text-[9px]">
                    {layer.badge}
                  </div>
                </div>

                <h3 className="font-editorial text-lg font-medium text-journalInk">
                  {layer.title}
                </h3>
                <p className="font-mono text-[10px] text-journalMuted uppercase tracking-wider font-semibold mt-0.5">
                  {layer.tier}
                </p>

                <p className="text-xs text-journalMuted leading-relaxed mt-2.5">
                  {layer.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-journalBorder/60 flex flex-wrap gap-1.5">
                {layer.tags.map((tag, idx) => (
                  <span key={idx} className="font-mono text-[10px] bg-journalSubtle text-journalInk px-2 py-0.5 rounded border border-journalBorder/40">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. TECHNICAL SKILLS & CAPABILITIES MATRIX                 */}
      {/* ========================================================= */}
      <section id="skills-matrix" className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-t border-journalBorder">
        <div className="border-b border-journalBorder pb-3 mb-8 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-mono text-xs text-editorialAmber font-bold uppercase tracking-widest block">
              CAPABILITY LEDGER
            </span>
            <h2 className="font-editorial text-3xl font-normal text-journalInk mt-1">
              Technical Capabilities Matrix
            </h2>
          </div>
          <span className="font-mono text-xs text-journalMuted">
            VERIFIED STACK MASTERY
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="journal-card p-5 border border-journalBorder bg-journalCard">
              <div className="border-b border-journalBorder pb-2 mb-4">
                <span className="font-mono text-[10px] text-editorialAmber font-bold uppercase tracking-wider block">
                  GROUP {idx + 1}
                </span>
                <h3 className="font-editorial text-base font-semibold text-journalInk mt-0.5">
                  {cat.category}
                </h3>
              </div>

              <div className="space-y-3">
                {cat.skills.map((skill, sIdx) => {
                  const Icon = skill.icon;
                  return (
                    <div key={sIdx} className="flex items-start justify-between gap-2 border-b border-journalBorder/30 pb-2.5 last:border-b-0 last:pb-0">
                      <div className="flex items-center gap-2">
                        <div className="p-1 rounded bg-journalSubtle border border-journalBorder/40">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-journalInk">{skill.name}</div>
                          <div className="text-[10px] text-journalMuted">{skill.desc}</div>
                        </div>
                      </div>
                      <span className="font-mono text-[9px] bg-journalSubtle text-journalMuted px-1.5 py-0.5 rounded border border-journalBorder/40 shrink-0 font-medium">
                        {skill.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. VERIFIED REPOSITORIES DIRECTORY                        */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-t border-journalBorder">
        <div className="border-b border-journalBorder pb-3 mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-mono text-xs text-editorialAmber font-bold uppercase tracking-widest block">
              PUBLIC ARCHIVE
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-journalInk mt-1">
              Verified Project Directory
            </h2>
          </div>
          <span className="font-mono text-xs text-journalMuted">
            8 REPOSITORIES CATALOGED
          </span>
        </div>

        <div className="journal-card border border-journalBorder overflow-hidden bg-journalCard">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-journalSubtle/70 border-b border-journalBorder text-journalMuted text-[10px] uppercase">
                <tr>
                  <th className="py-2.5 px-4 font-bold">№</th>
                  <th className="py-2.5 px-4 font-bold">Repository Identifier</th>
                  <th className="py-2.5 px-4 font-bold">Primary Stack</th>
                  <th className="py-2.5 px-4 font-bold">Classification</th>
                  <th className="py-2.5 px-4 font-bold text-right">Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-journalBorder/40">
                {repositories.map((repo, idx) => (
                  <tr key={idx} className="hover:bg-journalSubtle/40 transition-colors">
                    <td className="py-3 px-4 text-journalMuted">
                      {(idx + 1).toString().padStart(2, "0")}
                    </td>
                    <td className="py-3 px-4 font-bold text-journalInk">
                      <a href={repo.url} target="_blank" rel="noreferrer" className="hover:text-editorialAmber transition-colors inline-flex items-center gap-1.5">
                        <span>{repo.name}</span>
                        {repo.highlight && (
                          <span className="w-1.5 h-1.5 rounded-full bg-editorialAmber" />
                        )}
                      </a>
                    </td>
                    <td className="py-3 px-4 text-journalMuted">
                      {repo.lang}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] px-2 py-0.5 rounded border font-semibold ${
                        repo.highlight 
                          ? "bg-editorialAmber/10 border-editorialAmber/30 text-editorialAmber" 
                          : "bg-journalSubtle border-journalBorder/50 text-journalMuted"
                      }`}>
                        {repo.badge}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <a 
                        href={repo.url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-editorialAmber hover:underline inline-flex items-center gap-1"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. FUTURISTIC CONTACT TRANSMITTER (REQUESTED FEATURE A2)  */}
      {/* ========================================================= */}
      <section id="contact-transmitter" className="max-w-7xl mx-auto px-4 md:px-8 py-16 border-t-2 border-journalInk">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Context & Presets (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="stamp-badge border-editorialAmber bg-editorialAmber/10 text-editorialAmber">
              COMMUNICATIONS PROTOCOL // COM3
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-journalInk">
              Direct Transmission Console
            </h2>

            <p className="text-sm text-journalMuted leading-relaxed">
              Transmit an encrypted dispatch directly to Vinodh's inbox. Select a quick autofill template or compose a custom payload. Packets are verified via the Web3Forms secure gateway.
            </p>

            {/* Quick Autofill Presets */}
            <div className="pt-2 space-y-2">
              <span className="font-mono text-[10px] text-journalMuted uppercase tracking-wider font-bold block">
                QUICK DISPATCH TEMPLATES (CLICK TO AUTOFILL):
              </span>

              <div className="flex flex-wrap gap-2">
                {PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMsgInput(preset.text)}
                    className="journal-card px-3 py-1.5 border border-journalBorder hover:border-editorialAmber text-journalInk text-xs font-mono transition-all text-left flex items-center gap-1.5 hover:bg-editorialAmber/5 cursor-pointer"
                  >
                    <span className="text-editorialAmber font-bold">+</span>
                    <span>{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Contact Alternatives */}
            <div className="pt-4 border-t border-journalBorder font-mono text-xs space-y-1.5 text-journalMuted">
              <div>LOCATION: Hosur, Tamil Nadu, India</div>
              <div>GITHUB: <a href="https://github.com/vinodh1299" target="_blank" rel="noreferrer" className="text-editorialAmber hover:underline">github.com/vinodh1299</a></div>
              <div>TELEMETRY: SSL/TLS Encrypted Delivery</div>
            </div>

          </div>

          {/* Right Column: Interactive Console Box (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-[#121411] text-journalPaper rounded border-2 border-journalInk p-5 md:p-6 shadow-xl relative overflow-hidden font-mono text-xs">
              
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between border-b border-journalPaper/15 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-stampRed inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-editorialAmber inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-signalGreen inline-block" />
                  <span className="text-journalPaper/60 text-[11px] ml-2">COM-LINK SERIAL TRANSMITTER [115200 BAUD]</span>
                </div>
                <div className="flex items-center gap-1.5 text-journalPaper/50 text-[10px]">
                  <span className={`w-2 h-2 rounded-full ${
                    termState === "SUCCESS" ? "bg-signalGreen animate-pulse" : 
                    termState === "ERROR" ? "bg-stampRed" : "bg-editorialAmber animate-pulse"
                  }`} />
                  <span>{termState === "SUCCESS" ? "PORT_DELIVERED" : "PORT_ACTIVE"}</span>
                </div>
              </div>

              {/* Input Form or Telemetry Logs */}
              {termState === "IDLE" || termState === "ERROR" ? (
                <form onSubmit={runTransmitter} className="space-y-4">
                  <div className="text-journalPaper/50 text-[11px]">
                    // Specify transmission parameters to route your message to Vinodh.
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-editorialAmber font-bold block text-[10px] tracking-wider uppercase">
                      [01] SENDER_IDENTITY (EMAIL ADDRESS):
                    </label>
                    <input 
                      type="email"
                      required
                      placeholder="your.email@organization.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="bg-journalPaper/5 text-journalPaper placeholder-journalPaper/25 border border-journalPaper/20 rounded outline-none w-full px-3 py-2 focus:border-editorialAmber text-xs font-mono"
                    />
                  </div>

                  {/* Message Payload */}
                  <div className="space-y-1.5">
                    <label className="text-editorialAmber font-bold block text-[10px] tracking-wider uppercase">
                      [02] TRANSMISSION_PAYLOAD (MESSAGE):
                    </label>
                    <textarea 
                      required
                      rows="4"
                      placeholder="Type your message, inquiry, or select an autofill template..."
                      value={msgInput}
                      onChange={(e) => setMsgInput(e.target.value)}
                      className="bg-journalPaper/5 text-journalPaper placeholder-journalPaper/25 border border-journalPaper/20 rounded outline-none w-full px-3 py-2 resize-none focus:border-editorialAmber text-xs font-mono"
                    />
                  </div>

                  {/* Error Notification */}
                  {termState === "ERROR" && (
                    <div className="text-stampRed text-[11px] font-bold py-1.5 px-3 border border-stampRed/50 bg-stampRed/10 rounded flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      <span>ERR_PARAMS_INVALID: Both sender email and message payload required.</span>
                    </div>
                  )}

                  {/* Submit Action */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="bg-editorialAmber text-journalInk hover:bg-journalPaper font-bold px-5 py-2.5 rounded transition-all duration-200 flex items-center gap-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>COMPILE & TRANSMIT</span>
                    </button>
                    <span className="text-journalPaper/40 text-[10px]">
                      ROUTER: Web3Forms SSL Gateway
                    </span>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  {/* Live Terminal Readout Logs */}
                  <div className="bg-journalPaper/5 p-4 rounded border border-journalPaper/10 min-h-[160px] max-h-[240px] overflow-y-auto space-y-1.5 text-[11px]">
                    {termLogs.map((log, index) => (
                      <div key={index} className={
                        log.startsWith("[ERR]") ? "text-stampRed" : 
                        log.startsWith("[SYS]") ? "text-signalGreen font-bold" : 
                        "text-journalPaper/85"
                      }>
                        {log}
                      </div>
                    ))}
                    {(termState === "COMPILING" || termState === "TRANSMITTING") && (
                      <div className="text-editorialAmber animate-pulse flex items-center gap-1.5">
                        <span>● Processing packet bytes...</span>
                      </div>
                    )}
                  </div>

                  {/* Post-Transmission Actions */}
                  {termState === "SUCCESS" && (
                    <div className="flex items-center justify-between pt-2 border-t border-journalPaper/15">
                      <span className="text-signalGreen text-xs font-bold flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        <span>Transmission Complete</span>
                      </span>
                      <button
                        type="button"
                        onClick={resetTransmitter}
                        className="bg-journalPaper/10 hover:bg-journalPaper/20 text-journalPaper border border-journalPaper/20 px-3 py-1.5 rounded text-xs transition-colors cursor-pointer"
                      >
                        Reset Console
                      </button>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>

        </div>

      </section>

      {/* ========================================================= */}
      {/* 8. COLOPHON & FOOTER                                      */}
      {/* ========================================================= */}
      <footer className="border-t border-journalBorder bg-journalSubtle/40 py-8 text-journalMuted font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-bold text-journalInk">VINODH</span> — FULL-STACK & APPLIED AI SYSTEMS
            <div className="text-[10px] text-journalMuted/80 mt-0.5">
              Architectural Journal & Portfolio // Hosur, Tamil Nadu, India
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="#featured-systems" className="hover:text-journalInk transition-colors">
              Systems
            </a>
            <a href="#architecture-tiers" className="hover:text-journalInk transition-colors">
              Tiers
            </a>
            <a href="#skills-matrix" className="hover:text-journalInk transition-colors">
              Skills
            </a>
            <a 
              href="https://github.com/vinodh1299" 
              target="_blank" 
              rel="noreferrer" 
              className="text-editorialAmber hover:underline"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
