import React, { useState, useEffect, useRef } from "react";
import { 
  motion, 
  useScroll, 
  useTransform, 
  AnimatePresence 
} from "framer-motion";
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
  Settings
} from "lucide-react";

// Recruiter Quick Presets
const PRESETS = [
  {
    label: "Interview Request",
    text: "Hi Vinodh, I saw your portfolio and your work on HRMs-ERP and ROH-ERP. I'd love to schedule a brief call to discuss a Fullstack/Edge role on our team."
  },
  {
    label: "Project Inquiry",
    text: "Hi Vinodh, I am looking for a developer to help build a custom role-based platform. Let's connect to discuss details and timelines."
  },
  {
    label: "Say Hello",
    text: "Hi Vinodh, just testing out your interactive console. Excellent notebook design and clear project diagrams!"
  }
];

// Mock Repositories Data
const repositories = [
  { name: "convert-app", lang: "Python", url: "https://github.com/vinodh1299/convert-app" },
  { name: "enterprise-ai-platform", lang: "Python", url: "https://github.com/vinodh1299/enterprise-ai-platform" },
  { name: "HRMs-ERP", lang: "Dart", url: "https://github.com/vinodh1299/HRMs-ERP" },
  { name: "MUSIC-SYNC", lang: "TypeScript", url: "https://github.com/vinodh1299/MUSIC-SYNC" },
  { name: "PRE-DISPATCH-INSPECTION", lang: "Java", url: "https://github.com/vinodh1299/PRE-DISPATCH-INSPECTION" },
  { name: "python-api", lang: "Python", url: "https://github.com/vinodh1299/python-api" },
  { name: "ROH-BACKOFFICE", lang: "EJS", url: "https://github.com/vinodh1299/ROH-BACKOFFICE" },
  { name: "ROH-ERP", lang: "Dart", url: "https://github.com/vinodh1299/ROH-ERP" }
];

// Interactive Trace Paths (Explains both logical action and technology used)
const TRACE_PATHS = {
  enterpriseAI: {
    label: "Trace Enterprise AI Multi-Agent Prompt Flow",
    buttonLabel: "01. ENTERPRISE AI",
    steps: [
      { loc: "01 INTERFACE", action: "User enters prompt query in React dashboard console", code: "POST /api/ai/agent/chat { prompt }" },
      { loc: "02 SERVICE", action: "FastAPI router checks input and filters private PII data", code: "Security.sanitize(prompt) -> redactPII()" },
      { loc: "03 DATA", action: "pgvector similarity search queries hybrid database", code: "SELECT text FROM documents WHERE embedding <=> vector" },
      { loc: "04 INTELLIGENCE", action: "Autonomous ReAct agent loop calls SQL search tools", code: "AgentLoop.callTool('query_database')" },
      { loc: "05 EDGE", action: "Streams token metrics and costs back to telemetry logging", code: "Observability.logCostMetrics(P90_latency)" }
    ]
  },
  shiftSync: {
    label: "Trace HRMs ERP Shift Sync Request",
    buttonLabel: "02. HRMs ERP SYNC",
    steps: [
      { loc: "01 INTERFACE", action: "Flutter Client requests worker shift schedules", code: "GET /api/v1/shifts/assign" },
      { loc: "02 SERVICE", action: "Express Backend verifies user authorization role", code: "authMiddleware.verifyRole('ADMIN')" },
      { loc: "03 DATA", action: "PostgreSQL Database writes new shift assignments", code: "INSERT INTO employee_shifts VALUES..." },
      { loc: "04 INTELLIGENCE", action: "AI Optimizer resolves shift constraints and conflicts", code: "Optimizer.matchShifts(workerPool)" },
      { loc: "05 EDGE", action: "Flutter app syncs cached data and triggers notification", code: "PushAgent.notifyDevice(deviceId)" }
    ]
  },
  musicSync: {
    label: "Trace MUSIC-SYNC Audio Session",
    buttonLabel: "03. MUSIC SYNC",
    steps: [
      { loc: "01 INTERFACE", action: "React Frontend listens to exact audio playback position", code: "AudioCtx.currentTime -> SyncBroker" },
      { loc: "02 SERVICE", action: "WebSocket server broadcasts drift metrics to clients", code: "io.to(room).emit('sync_ping', { offset })" },
      { loc: "03 DATA", action: "In-memory database queries active room session state", code: "redis.hgetall('session_state')" },
      { loc: "04 INTELLIGENCE", action: "Drift compensation algorithm adjusts player timelines", code: "driftCompensationFactor = Math.min(drift, 150)" },
      { loc: "05 EDGE", action: "Browser audio speakers adjust speed to keep music synced", code: "schedulePlaybackTick(adjustedTime)" }
    ]
  }
};

const LAYERS_DATA = [
  {
    num: "01",
    tier: "INTERFACE TIER",
    title: "Frontend & Mobile Presentation",
    desc: "What users interact with: Cross-platform mobile layouts and responsive web interfaces.",
    tags: ["MUSIC-SYNC (TypeScript)"],
    isAI: false
  },
  {
    num: "02",
    tier: "SERVICE TIER",
    title: "Server Backends & REST APIs",
    desc: "Under the hood: Directs business logic, gates user authentication, runs REST APIs, and redacts sensitive PII data.",
    tags: ["ROH-BACKOFFICE (EJS / Express)", "enterprise-ai-platform (FastAPI)", "python-api (Python)"],
    isAI: false
  },
  {
    num: "03",
    tier: "DATA TIER",
    title: "Relational Database Schemas",
    desc: "Where data lives: Configurations for structured databases, Redis caching layers, and pgvector embeddings.",
    tags: ["PostgreSQL (pgvector)", "MySQL", "Redis (Cache)", "Firebase Live State"],
    isAI: false
  },
  {
    num: "04",
    tier: "INTELLIGENCE TIER",
    title: "AI RAG & Matching Systems",
    desc: "Smart logic: Custom scheduling solvers, autonomous tool-calling ReAct agents, and hybrid dense/sparse RAG pipelines.",
    tags: ["enterprise-ai-platform (ReAct Agent)", "Shift Optimizers", "Python RAG Helpers"],
    isAI: true
  },
  {
    num: "05",
    tier: "EDGE & HARDWARE TIER",
    title: "Physical Devices & Biometrics",
    desc: "Real-world tech: Integrations with handheld QR scanners, device sensors, and offline queues.",
    tags: ["PRE-DISPATCH-INSPECTION (Android)"],
    isAI: false
  }
];

export default function App() {
  const [activeTrace, setActiveTrace] = useState("enterpriseAI");
  const [traceStep, setTraceStep] = useState(0);
  const [isPlayingTrace, setIsPlayingTrace] = useState(true);

  // Futuristic Contact Terminal State
  const [emailInput, setEmailInput] = useState("");
  const [msgInput, setMsgInput] = useState("");
  const [termLogs, setTermLogs] = useState([]);
  const [termState, setTermState] = useState("IDLE"); // IDLE, COMPILING, TRANSMITTING, SUCCESS, ERROR
  const [cursorBlink, setCursorBlink] = useState(true);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  // Track scroll position to draw travelling dot
  const dotProgressY = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  // Scroll handler for request tracer simulation
  useEffect(() => {
    let interval;
    if (isPlayingTrace) {
      interval = setInterval(() => {
        setTraceStep((prev) => (prev + 1) % TRACE_PATHS[activeTrace].steps.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [activeTrace, isPlayingTrace]);

  // Terminal cursor blinking
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorBlink((b) => !b);
    }, 5500);
    return () => clearInterval(cursorInterval);
  }, []);

  const runTransmitter = async (e) => {
    e.preventDefault();
    if (!emailInput || !msgInput) {
      setTermState("ERROR");
      setTermLogs(["[ERR] ERR_NULL_PARAMS: sender_email or payload_message missing", "[ERR] Process terminated with status code 0x404."]);
      return;
    }

    setTermState("COMPILING");
    setTermLogs(["[COM3] Initiating message packet compilation...", "[COM3] Loading encryption modules..."]);

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

    // Phase 1: Compile
    await new Promise(r => setTimeout(r, 1200));
    setTermLogs((prev) => [
      ...prev,
      "[COM3] PACKET HEADER: [TYPE=DATA_ENVELOPE, SIZE=482B]",
      `[COM3] ENVELOPE SENDER: <${emailInput}>`,
      "[COM3] Applying RSA 2048-bit digital signature...",
      "[COM3] CRC-32 integrity validation check: PASSED (0x7F2A39B1)"
    ]);
    setTermState("TRANSMITTING");

    // Phase 2: Open Connection
    await new Promise(r => setTimeout(r, 1200));
    setTermLogs((prev) => [
      ...prev,
      "[COM3] Opening handshake with edge router api.vinodh.dev...",
      accessKey ? "[COM3] Gateway: Web3Forms Endpoint Initialized." : "[COM3] Gateway: Simulated Router Initialized.",
      "[COM3] Injecting serial data payload into buffer..."
    ]);

    // Phase 3: Send Data (Real or Mock)
    await new Promise(r => setTimeout(r, 1400));
    if (accessKey) {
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
            subject: "New message from Portfolio"
          })
        });
        const data = await response.json();
        if (response.ok && data.success) {
          setTermLogs((prev) => [
            ...prev,
            "[COM3] DATA STREAM TRANSMITTED successfully via Web3Forms gateway.",
            "[SYS] Confirmation code 202 ACCEPTED. Email delivered to Vinodh."
          ]);
          setTermState("SUCCESS");
        } else {
          setTermLogs((prev) => [
            ...prev,
            `[ERR] Web3Forms API rejected payload: ${data.message || 'Unknown response'}`
          ]);
          setTermState("ERROR");
        }
      } catch (err) {
        setTermLogs((prev) => [
          ...prev,
          `[ERR] NETWORK_ERROR: Failed to reach Web3Forms gateway: ${err.message}`
        ]);
        setTermState("ERROR");
      }
    } else {
      // Mock flow
      setTermLogs((prev) => [
        ...prev,
        "[COM3] [DEMO MODE] Data packet flushed locally (No API key set).",
        "[SYS] Packet simulation completed. Set VITE_WEB3FORMS_KEY to activate real delivery."
      ]);
      setTermState("SUCCESS");
    }
  };

  const resetTerminal = () => {
    setEmailInput("");
    setMsgInput("");
    setTermLogs([]);
    setTermState("IDLE");
  };

  return (
    <div ref={containerRef} className="min-h-screen relative font-sans text-ink selection:bg-brass selection:text-paper antialiased">
      
      {/* Background Notebook Texture Grid */}
      <div className="absolute inset-0 notebook-grid pointer-events-none z-0" />

      {/* Top Ledger Header Accent */}
      <div className="w-full bg-ink text-paper font-mono text-xs py-2 px-6 flex justify-between items-center border-b border-ledger select-none relative z-10">
        <span>LEDGER: VINODH_DEV_NBK_2026.LOG</span>
        <span className="hidden md:inline">SYSTEM STATE: VERIFIED // SECURE_PORTFOLIO</span>
        <span>BAUD: 115200</span>
      </div>

      {/* 2-Column Main Shell Layout */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        
        {/* Left Column: Fixed / Scroll Indicator Sidebar (Span 3 on Desktop) */}
        <aside className="lg:col-span-3 flex flex-col justify-between relative lg:sticky lg:top-16 lg:h-[80vh] border-b lg:border-b-0 pb-6 lg:pb-0">
          <div>
            {/* Title / Identity block */}
            <div className="border-b border-ledger pb-6">
              <span className="font-mono text-xs text-brass block uppercase tracking-widest mb-1">[ IDENTIFICATION ]</span>
              <h1 className="font-display text-4xl font-bold tracking-tight mb-2">Vinodh</h1>
              <p className="font-mono text-xs text-sigGreen font-semibold uppercase mb-4">
                Fullstack & Edge Developer
              </p>
              <div className="text-xs text-ink/75 leading-relaxed space-y-2">
                <p>Building clean, full-stack software—from mobile applications for autism care centers to robust backend systems and edge device integrations.</p>
                <p className="text-[11px] font-mono border-l-2 border-redline pl-2 bg-redline/5 py-1">
                  NOTE: Main active products include <span className="font-bold">HRMs-ERP</span> and <span className="font-bold">ROH-ERP</span>.
                </p>
              </div>
            </div>

            {/* Quick Metadata Logs */}
            <div className="mt-6 space-y-3 font-mono text-xs">
              <div className="flex justify-between py-1 border-b border-ledger/30">
                <span className="text-ink/65">LOCATION:</span>
                <span>Bengaluru, IN</span>
              </div>
              <div className="flex justify-between py-1 border-b border-ledger/30">
                <span className="text-ink/65">COMMITS:</span>
                <span>100+ Production</span>
              </div>
              <div className="flex justify-between py-1 border-b border-ledger/30">
                <span className="text-ink/65">MAIN HOSTING:</span>
                <span className="text-brass font-bold">PRODUCTION CLOUD // FLUTTER</span>
              </div>
            </div>

            {/* Signal Trace Dot sidebar (Desktop Only) */}
            <div className="hidden lg:block mt-10 relative pl-4 border-l border-ledger/60 h-44">
              <span className="font-mono text-[10px] text-brass uppercase block absolute -top-5 left-0">SCROLL TRACKER</span>
              <motion.div 
                style={{ top: dotProgressY }} 
                className="w-2.5 h-2.5 rounded-full bg-brass absolute -left-[5px] shadow-sm shadow-brass"
              />
              <div className="text-xs font-mono space-y-5 text-ink/50 pt-2 pl-2">
                <div>
                  <span className="block text-[10px] font-bold text-ink/80">01 INTERFACE</span>
                  <span className="text-[9px]">React / Flutter / Canvas</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-ink/80">03 DATA</span>
                  <span className="text-[9px]">Relational ledgers</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-ink/80">05 EDGE</span>
                  <span className="text-[9px]">Biometrics & serial port</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social connections */}
          <div className="mt-8 pt-4 border-t border-ledger flex items-center justify-between gap-4 font-mono text-xs">
            <a 
              href="https://github.com/vinodh1299" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2 text-ink hover:text-brass transition-colors duration-200"
            >
              <Github className="w-4 h-4" />
              <span>github.com/vinodh1299</span>
            </a>
            <span className="text-ledger">|</span>
            <span className="text-redline animate-pulse">● RECORDING</span>
          </div>
        </aside>

        {/* Right Column: Scrolling Notebook Details (Span 9 on Desktop) */}
        <main className="lg:col-span-9 space-y-16">
          
          {/* Section 1: Hero & Interactive request tracer */}
          <section className="bg-paper border border-ledger rounded p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 dot-grid opacity-30 pointer-events-none" />
            
            <div className="border-b border-ledger pb-4 mb-6">
              <span className="font-mono text-xs text-brass uppercase block">[ INTERACTIVE BLUEPRINT ]</span>
              <h2 className="font-display text-2xl font-bold mt-1">Diagnostic Packet Tracing</h2>
              <p className="text-xs text-ink/80 mt-1">
                An engineer's view of how data flows across the system tiers. Select a trace pattern to simulate.
              </p>
            </div>

            {/* Selection Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-6">
              {Object.keys(TRACE_PATHS).map((key) => (
                <button
                  key={key}
                  onClick={() => {
                    setActiveTrace(key);
                    setTraceStep(0);
                  }}
                  className={`text-left p-3 font-mono text-xs border rounded transition-all duration-200 ${
                    activeTrace === key 
                      ? "border-brass bg-brass/5 text-brass" 
                      : "border-ledger/50 bg-paper/50 hover:bg-ledger/10 text-ink/80"
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {TRACE_PATHS[key].buttonLabel}
                  </div>
                  <div className="text-[10px] mt-1 text-ink/60 truncate">{TRACE_PATHS[key].label}</div>
                </button>
              ))}
            </div>

            {/* Trace Step Display */}
            <div className="bg-ink text-paper rounded p-4 font-mono text-xs relative border border-ledger">
              <div className="absolute top-2 right-3 flex items-center gap-1 text-[10px] text-paper/50">
                <span className="w-1.5 h-1.5 rounded-full bg-sigGreen animate-pulse" />
                <span>TRACE EXECUTION LIVE</span>
              </div>
              
              <div className="space-y-4">
                {TRACE_PATHS[activeTrace].steps.map((step, idx) => {
                  const isActive = idx === traceStep;
                  return (
                    <div 
                      key={idx} 
                      className={`flex flex-col md:flex-row md:items-center justify-between gap-2 p-2 rounded transition-colors duration-300 ${
                        isActive ? "bg-paper/10 text-brass border-l-2 border-brass pl-1.5" : "text-paper/60"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 text-[10px] border font-bold ${
                          isActive ? "border-brass text-brass" : "border-paper/20 text-paper/40"
                        }`}>
                          {step.loc}
                        </span>
                        <span className="text-[11px]">{step.action}</span>
                      </div>
                      <div className="bg-paper/5 text-paper/90 px-2 py-1 rounded text-[10px] border border-paper/10 font-mono font-medium max-w-xs md:max-w-md overflow-x-auto select-all">
                        {step.code}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 2: FEATURED HIGH PROMINENCE PROJECTS */}
          <section className="space-y-8">
            <div className="border-b border-ledger pb-2 flex items-center justify-between">
              <span className="font-mono text-xs text-brass uppercase font-bold">[ MAJOR ENTERPRISE WORK ]</span>
              <span className="text-redline text-[10px] font-mono font-bold">// TRIPLE-CORE AI & ERP SYSTEMS</span>
            </div>

            {/* Case Study 1: enterprise-ai-platform */}
            <div className="border-2 border-redline bg-paper/60 p-6 rounded shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-redline text-paper font-mono text-[9px] font-bold px-2 py-1 select-none animate-pulse">
                FEATURED PROJECT #01
              </div>

              <div className="border-b border-ledger/50 pb-4 mb-4">
                <span className="font-mono text-xs text-redline font-semibold">ENTERPRISE AI PLATFORM</span>
                <h3 className="font-display text-3xl font-extrabold tracking-tight mt-1 text-ink">
                  enterprise-ai-platform
                </h3>
                <p className="font-mono text-[11px] text-ink/75 mt-1">
                  Built-with: <span className="font-semibold text-sigGreen">Python · FastAPI · PostgreSQL (pgvector) · Redis · Ollama (Llama 3.2) · Docker</span>
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="text-xs text-ink/90 space-y-3 leading-relaxed">
                  <p>
                    A production-grade, multi-agent AI engine configured to process hybrid dense/sparse vector document RAG search, execute natural language Text-to-SQL business intelligence, and manage stateful multi-turn conversation memory.
                  </p>
                  <h4 className="font-mono text-xs font-bold text-brass uppercase mt-3">Core Achievements & Features:</h4>
                  <ul className="list-disc list-inside space-y-1.5 text-ink/80">
                    <li><strong>Hybrid Dense/Sparse RAG:</strong> Combines semantic pgvector cosine search with sparse keyword search (RRF + Reranking) for precise documents retrieval.</li>
                    <li><strong>Autonomous Agent (HITL):</strong> Runs a ReAct tool-calling loop with risk-staged manager approvals for secure operations.</li>
                    <li><strong>Text-to-SQL Analytics:</strong> Parses natural language requests into read-only SQL queries with built-in database sanitization guardrails.</li>
                    <li><strong>Observability & Guardrails:</strong> Prompts injection detection, automated PII redaction, and token cost/latency tracking dashboards.</li>
                  </ul>
                  <div className="pt-2">
                    <a 
                      href="https://github.com/vinodh1299/enterprise-ai-platform" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-brass border border-brass hover:bg-brass hover:text-paper px-3 py-1.5 rounded transition-all duration-200"
                    >
                      <FolderGit className="w-3.5 h-3.5" />
                      <span>REPOSITORY PATH</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* SVG Blueprint Diagram Enterprise AI */}
                <div className="border border-ledger/40 bg-paper/80 p-3 rounded flex flex-col justify-between font-mono text-[9px] text-ink/70">
                  <div className="text-[10px] font-bold text-ink uppercase mb-2 border-b border-ledger/40 pb-1">
                    System Architecture Schema
                  </div>
                  <div className="flex justify-center items-center py-4 bg-paper/20 rounded">
                    <svg viewBox="0 0 320 150" className="w-full h-auto max-h-40 stroke-ink fill-none" strokeWidth="1.5">
                      {/* React Frontend */}
                      <rect x="10" y="15" width="70" height="30" rx="2" />
                      <text x="45" y="33" textAnchor="middle" stroke="none" fill="currentColor" className="text-[7px] font-bold">React UI</text>

                      {/* FastAPI backend router */}
                      <rect x="110" y="15" width="90" height="35" rx="2" strokeDasharray="3,3" />
                      <text x="155" y="31" textAnchor="middle" stroke="none" fill="currentColor" className="text-[7px] font-bold">FastAPI Core</text>
                      <text x="155" y="42" textAnchor="middle" stroke="none" fill="currentColor" className="text-[6px] opacity-80">ReAct Agent</text>

                      {/* Guardrails */}
                      <rect x="110" y="75" width="90" height="25" rx="2" />
                      <text x="155" y="90" textAnchor="middle" stroke="none" fill="currentColor" className="text-[6px] font-bold">PII Redactor</text>

                      {/* Vector DB */}
                      <rect x="230" y="15" width="80" height="30" rx="2" />
                      <text x="270" y="33" textAnchor="middle" stroke="none" fill="currentColor" className="text-[7px] font-bold">pgvector DB</text>

                      {/* Ollama/Gemini LLM */}
                      <rect x="230" y="70" width="80" height="30" rx="2" />
                      <text x="270" y="88" textAnchor="middle" stroke="none" fill="currentColor" className="text-[7px] font-bold">Ollama/Gemini</text>

                      {/* Connections */}
                      <path d="M 80 30 L 110 30" />
                      <path d="M 155 50 L 155 75" />
                      <path d="M 200 30 L 230 30" />
                      <path d="M 200 40 L 230 85" />
                    </svg>
                  </div>
                  <div className="text-[9px] italic border-t border-ledger/30 pt-1 mt-2 text-center text-ink/50">
                    Figure 1.1: Multi-Agent platform structure with PII Sanitizer.
                  </div>
                </div>
              </div>
            </div>

            {/* Case Study 2: HRMs-ERP */}
            <div className="border-2 border-brass bg-paper/60 p-6 rounded shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brass text-paper font-mono text-[9px] font-bold px-2 py-1 select-none">
                FEATURED PROJECT #02
              </div>

              <div className="border-b border-ledger/50 pb-4 mb-4">
                <span className="font-mono text-xs text-brass font-semibold">PRODUCTION ERP PLATFORM</span>
                <h3 className="font-display text-3xl font-extrabold tracking-tight mt-1 text-ink">
                  HRMs-ERP
                </h3>
                <p className="font-mono text-[11px] text-ink/75 mt-1">
                  Built-with: <span className="font-semibold text-sigGreen">Dart · Flutter · Node.js · Express · PostgreSQL</span>
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="text-xs text-ink/90 space-y-3 leading-relaxed">
                  <p>
                    A comprehensive, scale-ready Human Resource Management System built to manage workforce attendance, live shifts tracking, automated payroll, and scheduling. It replaces paper ledgers with a secure, real-time database.
                  </p>
                  <h4 className="font-mono text-xs font-bold text-brass uppercase mt-3">Core Achievements & Features:</h4>
                  <ul className="list-disc list-inside space-y-1.5 text-ink/80">
                    <li><strong>Automated Scheduling:</strong> Uses dynamic shift constraint satisfaction algorithms to prevent conflicts.</li>
                    <li><strong>Instant Payroll:</strong> Processes calculations automatically, saving hours of weekly administration.</li>
                    <li><strong>Confidentiality Gated (RBAC):</strong> Employs secure role-based database access to protect sensitive employee records.</li>
                  </ul>
                  <div className="pt-2">
                    <a 
                      href="https://github.com/vinodh1299/HRMs-ERP" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-brass border border-brass hover:bg-brass hover:text-paper px-3 py-1.5 rounded transition-all duration-200"
                    >
                      <FolderGit className="w-3.5 h-3.5" />
                      <span>REPOSITORY PATH</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* SVG Blueprint Diagram HRMs */}
                <div className="border border-ledger/40 bg-paper/80 p-3 rounded flex flex-col justify-between font-mono text-[9px] text-ink/70">
                  <div className="text-[10px] font-bold text-ink uppercase mb-2 border-b border-ledger/40 pb-1">
                    System Architecture Schema
                  </div>
                  <div className="flex justify-center items-center py-4 bg-paper/20 rounded">
                    <svg viewBox="0 0 320 180" className="w-full h-auto max-h-40 stroke-ink fill-none" strokeWidth="1.5">
                      {/* Flutter Client */}
                      <rect x="10" y="10" width="70" height="35" rx="2" strokeDasharray="3,3" />
                      <text x="45" y="25" textAnchor="middle" className="fill-ink stroke-none font-bold">Flutter Client</text>
                      <text x="45" y="37" textAnchor="middle" className="fill-ink stroke-none text-[8px]">[Android/iOS]</text>

                      {/* Server API Gateway */}
                      <rect x="120" y="10" width="80" height="45" rx="1" />
                      <text x="160" y="25" textAnchor="middle" className="fill-ink stroke-none font-bold">API Gateway</text>
                      <text x="160" y="37" textAnchor="middle" className="fill-ink stroke-none text-[8px]">[Express.js]</text>

                      {/* Constraint Solver */}
                      <rect x="120" y="80" width="80" height="35" rx="1" className="stroke-brass" />
                      <text x="160" y="95" textAnchor="middle" className="fill-brass stroke-none font-bold">Shift Optimizer</text>
                      <text x="160" y="107" textAnchor="middle" className="fill-brass stroke-none text-[8px]">[Constraint Engine]</text>

                      {/* Database */}
                      <rect x="240" y="10" width="70" height="45" rx="2" />
                      <text x="275" y="27" textAnchor="middle" className="fill-ink stroke-none font-bold">PostgreSQL</text>
                      <text x="275" y="39" textAnchor="middle" className="fill-ink stroke-none text-[8px]">[Ledger Indices]</text>

                      {/* Sync Server */}
                      <rect x="240" y="80" width="70" height="35" rx="2" />
                      <text x="275" y="95" textAnchor="middle" className="fill-ink stroke-none font-bold">Sync Cache</text>
                      <text x="275" y="107" textAnchor="middle" className="fill-ink stroke-none text-[8px]">[Redis Store]</text>

                      {/* Connections */}
                      <path d="M 80 27 L 120 27" />
                      <path d="M 200 27 L 240 27" />
                      <path d="M 160 55 L 160 80" />
                      <path d="M 200 97 L 240 97" />
                      
                      {/* Marginalia arrow */}
                      <circle cx="160" cy="75" r="1.5" className="fill-brass stroke-none" />
                      <path d="M 80 27 L 90 32" strokeWidth="1" className="stroke-brass" />
                    </svg>
                  </div>
                  <div className="text-[9px] italic border-t border-ledger/30 pt-1 mt-2 text-center text-ink/50">
                    Figure 1.2: Micro-RAG router interfacing dynamic Flutter clients.
                  </div>
                </div>
              </div>
            </div>

            {/* Case Study 3: ROH-ERP */}
            <div className="border-2 border-brass bg-paper/60 p-6 rounded shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brass text-paper font-mono text-[9px] font-bold px-2 py-1 select-none">
                FEATURED PROJECT #03
              </div>

              <div className="border-b border-ledger/50 pb-4 mb-4">
                <span className="font-mono text-xs text-brass font-semibold">AUTISM CENTER THERAPY ERP</span>
                <h3 className="font-display text-3xl font-extrabold tracking-tight mt-1 text-ink">
                  ROH-ERP
                </h3>
                <p className="font-mono text-[11px] text-ink/75 mt-1">
                  Built-with: <span className="font-semibold text-sigGreen">Dart · Flutter · Express · MySQL · EJS Backoffice</span>
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* SVG Blueprint Diagram ROH */}
                <div className="border border-ledger/40 bg-paper/80 p-3 rounded flex flex-col justify-between font-mono text-[9px] text-ink/70 order-last lg:order-first">
                  <div className="text-[10px] font-bold text-ink uppercase mb-2 border-b border-ledger/40 pb-1">
                    Multi-Role Dashboards & Access Schema
                  </div>
                  <div className="flex justify-center items-center py-4 bg-paper/20 rounded">
                    <svg viewBox="0 0 320 180" className="w-full h-auto max-h-40 stroke-ink fill-none" strokeWidth="1.5">
                      {/* Parent role */}
                      <rect x="10" y="10" width="70" height="30" rx="1" />
                      <text x="45" y="27" textAnchor="middle" className="fill-ink stroke-none font-bold">Parents</text>
                      
                      {/* Therapist role */}
                      <rect x="10" y="60" width="70" height="30" rx="1" />
                      <text x="45" y="77" textAnchor="middle" className="fill-ink stroke-none font-bold">Therapists</text>

                      {/* Director role */}
                      <rect x="10" y="110" width="70" height="30" rx="1" />
                      <text x="45" y="127" textAnchor="middle" className="fill-ink stroke-none font-bold">Directors</text>

                      {/* Role-Based Gateway (RBAC) */}
                      <rect x="130" y="45" width="80" height="40" rx="3" className="stroke-brass" />
                      <text x="170" y="65" textAnchor="middle" className="fill-brass stroke-none font-bold">RBAC Gateway</text>
                      <text x="170" y="76" textAnchor="middle" className="fill-brass stroke-none text-[8px]">[Express API]</text>

                      {/* Backend DB */}
                      <rect x="250" y="45" width="60" height="40" rx="2" />
                      <text x="280" y="65" textAnchor="middle" className="fill-ink stroke-none font-bold">MySQL</text>

                      {/* Connections */}
                      <path d="M 80 25 L 130 55" />
                      <path d="M 80 75 L 130 65" />
                      <path d="M 80 125 L 130 75" />
                      <path d="M 210 65 L 250 65" />
                    </svg>
                  </div>
                  <div className="text-[9px] italic border-t border-ledger/30 pt-1 mt-2 text-center text-ink/50">
                    Figure 1.3: Multi-role routing structure gated by RBAC.
                  </div>
                </div>

                <div className="text-xs text-ink/90 space-y-3 leading-relaxed">
                  <p>
                    A Flutter-based therapy and client-tracking application built for the Ray of Hope Center for Autism, designed to replace manual registers and charts with a secure, role-specific dashboard system.
                  </p>
                  <h4 className="font-mono text-xs font-bold text-brass uppercase mt-3">Modules & Features:</h4>
                  <ul className="list-disc list-inside space-y-1.5 text-ink/80">
                    <li><strong>Three Purpose-Built Dashboards:</strong> Directors get admin overviews, therapists manage treatment logs, and parents track progress & schedules.</li>
                    <li><strong>Access Gated by RBAC:</strong> Granular role-based controls protecting sensitive client health and therapy milestones.</li>
                    <li><strong>Fullstack Implementation:</strong> Built end-to-end, connecting the Flutter client with Node.js controllers and EJS admin utilities.</li>
                  </ul>
                  <div className="pt-2">
                    <a 
                      href="https://github.com/vinodh1299/ROH-ERP" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-brass border border-brass hover:bg-brass hover:text-paper px-3 py-1.5 rounded transition-all duration-200"
                    >
                      <FolderGit className="w-3.5 h-3.5" />
                      <span>REPOSITORY PATH</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: THE FIVE STACK LAYERS */}
          <section className="space-y-6">
            <div className="border-b border-ledger pb-2">
              <span className="font-mono text-xs text-brass uppercase font-bold">[ FULL STACK ARCHITECTURE LAYERS ]</span>
            </div>

            <div className="space-y-4">
              {LAYERS_DATA.map((layer, idx) => (
                <div 
                  key={idx} 
                  className={`border border-ledger/60 bg-paper/20 rounded p-5 relative transition-all ${
                    layer.isAI ? "border-sigGreen/40 bg-sigGreen/5" : ""
                  }`}
                >
                  <span className="font-mono text-2xl font-bold text-ledger absolute top-3 right-4 select-none">
                    {layer.num} //
                  </span>
                  <span className={`font-mono text-xs uppercase block font-semibold ${
                    layer.isAI ? "text-sigGreen font-bold" : "text-brass"
                  }`}>
                    {layer.tier}
                  </span>
                  <h4 className={`font-display text-lg font-bold mt-0.5 ${
                    layer.isAI ? "text-sigGreen" : "text-ink"
                  }`}>
                    {layer.title}
                  </h4>
                  <p className="text-xs text-ink/75 mt-1 leading-relaxed">
                    {layer.desc}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {layer.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className={`font-mono text-[10px] px-2 py-0.5 rounded ${
                          layer.isAI 
                            ? "bg-sigGreen/10 border border-sigGreen/30 text-sigGreen font-bold" 
                            : "bg-ink/5 border border-ledger/20 text-ink/70"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: ALL PROJECTS DIRECTORY INDEX */}
          <section className="bg-paper border border-ledger/60 rounded p-5">
            <span className="font-mono text-xs text-brass uppercase block font-bold mb-2">[ PROJECT DIRECTORY INDEX ]</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {repositories.map((repo, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b border-ledger/30 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-ledger">{(idx + 1).toString().padStart(2, "0")}</span>
                    <a href={repo.url} target="_blank" rel="noreferrer" className="font-bold text-ink hover:text-brass transition-colors">
                      {repo.name}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    {repo.lang && (
                      <span className="text-[10px] bg-ink/5 px-1.5 py-0.5 rounded border border-ledger/20 text-ink/70">
                        {repo.lang}
                      </span>
                    )}
                    <a href={repo.url} target="_blank" rel="noreferrer" className="text-ledger hover:text-brass">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: NEW FUTURISTIC CONTACT TERMINAL */}
          <section className="bg-ink text-paper rounded border border-ledger p-6 relative overflow-hidden font-mono text-xs">
            {/* Design accents */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brass via-ledger to-sigGreen" />
            <div className="absolute bottom-2 right-2 w-16 h-16 dot-grid opacity-10 pointer-events-none" />

            <div className="flex justify-between items-center border-b border-paper/20 pb-4 mb-4 select-none">
              <div>
                <span className="text-brass block text-[10px] uppercase font-bold">TRANSMISSION CHANNEL</span>
                <span className="text-paper/90 text-sm font-bold">SERIAL INTERFACE [COM3]</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${
                  termState === "SUCCESS" ? "bg-green-500 animate-pulse" : termState === "ERROR" ? "bg-redline" : "bg-brass animate-pulse"
                }`} />
                <span className="text-[10px] text-paper/50">SYSTEM_COM_OK</span>
              </div>
            </div>

            {termState === "IDLE" || termState === "ERROR" ? (
              <form onSubmit={runTransmitter} className="space-y-4">
                <div className="text-paper/50 mb-4 select-none">
                  // Input contact details to assemble and transmit the connection packet.
                </div>

                <div className="space-y-4 bg-paper/5 p-4 rounded border border-paper/10">
                  {/* Unified styled form inputs */}
                  <div className="space-y-1.5">
                    <label className="text-brass font-bold block text-[10px] tracking-wider uppercase">
                      [01] SENDER_IDENTITY (EMAIL):
                    </label>
                    <input 
                      type="email"
                      required
                      placeholder="your-email@company.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="bg-transparent text-paper placeholder-paper/25 border border-paper/20 rounded outline-none w-full max-w-md px-3 py-1.5 focus:border-brass text-xs font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-brass font-bold block text-[10px] tracking-wider uppercase">
                      [02] MESSAGE_PAYLOAD:
                    </label>
                    <textarea 
                      required
                      rows="4"
                      placeholder="Type your message here..."
                      value={msgInput}
                      onChange={(e) => setMsgInput(e.target.value)}
                      className="bg-transparent text-paper placeholder-paper/25 border border-paper/20 rounded outline-none w-full px-3 py-1.5 resize-none focus:border-brass text-xs font-mono"
                    />
                  </div>

                  {/* Presets quick select */}
                  <div className="pt-2 border-t border-paper/10">
                    <span className="text-paper/40 text-[9px] block mb-2 select-none">
                      QUICK TEMPLATES (CLICK TO AUTOFILL):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {PRESETS.map((p, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setMsgInput(p.text)}
                          className="bg-paper/5 hover:bg-paper/15 text-paper border border-paper/20 hover:border-paper/40 px-2 py-1 rounded text-[10px] transition-all cursor-pointer font-mono"
                        >
                          + {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {termState === "ERROR" && (
                  <div className="text-redline text-[11px] font-bold py-1 px-2 border border-redline bg-redline/5 rounded flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>ERR_TRANSMISSION_REJECTED: Set parameters before running.</span>
                  </div>
                )}

                <div className="flex items-center gap-4">
                  <button
                    type="submit"
                    className="bg-brass text-paper hover:bg-paper hover:text-ink font-bold px-4 py-2 border border-brass rounded transition-all duration-200 flex items-center gap-2 cursor-pointer font-mono"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>COMPILE & TRANSMIT</span>
                  </button>
                  <span className="text-paper/40 text-[10px] select-none font-mono">
                    EXEC_PATH: vinodh1299/router.sh
                  </span>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="bg-paper/5 p-4 rounded border border-paper/10 min-h-[140px] max-h-[220px] overflow-y-auto space-y-1.5 font-mono text-[11px]">
                  {termLogs.map((log, index) => (
                    <div key={index} className={
                      log.startsWith("[ERR]") ? "text-redline" : 
                      log.startsWith("[SUCCESS]") || log.startsWith("[SYS]") ? "text-green-400" : "text-paper/70"
                    }>
                      {log}
                    </div>
                  ))}
                  {termState !== "SUCCESS" && termState !== "ERROR" && (
                    <div className="text-brass animate-pulse">
                      Processing transmission buffer...
                    </div>
                  )}
                </div>

                {termState === "SUCCESS" && (
                  <div className="flex gap-3">
                    <button
                      onClick={resetTerminal}
                      className="bg-paper/10 border border-paper/20 hover:bg-paper hover:text-ink text-paper px-4 py-1.5 rounded transition-all duration-200"
                    >
                      SEND ANOTHER PACKET
                    </button>
                    <div className="flex items-center gap-1 text-green-400 font-bold">
                      <Check className="w-4 h-4" />
                      <span>PACKET BUFFER FLUSHED</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="border-t border-paper/10 pt-3 mt-4 text-[10px] text-paper/40 flex justify-between select-none">
              <span>SECURITY CERTIFICATE: INTEGRATED_SSL</span>
              <span>CURSOR_BLINK: {cursorBlink ? "0x01" : "0x00"}</span>
            </div>
          </section>

        </main>
      </div>

      {/* Marginals redline border edge */}
      <div className="absolute top-0 bottom-0 left-[3%] w-[1px] notebook-redline pointer-events-none z-0" />
    </div>
  );
}
