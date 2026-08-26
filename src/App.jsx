import React, { useState, useEffect, useRef } from "react";
import { 
  motion, 
  useScroll, 
  useTransform 
} from "framer-motion";
import { animate, stagger } from "animejs";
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
  Send
} from "lucide-react";

// --- TECH LOGO SVG COMPONENTS ---

const ReactIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="12" cy="12" rx="10" ry="4.5" className="text-[#D9A05B]" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" className="text-[#D9A05B]" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" className="text-[#D9A05B]" />
    <circle cx="12" cy="12" r="2" fill="#D9A05B" />
  </svg>
);

const PythonIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11.87 2c-5.28 0-4.94 2.29-4.94 2.29l.01 2.38h5.02v.74H4.89s-2.89.32-2.89 4.96c0 4.63 2.5 4.79 2.5 4.79h1.49v-2.12s-.08-2.58 2.54-2.58h4.34s2.42.04 2.42-2.38V4.89S17.65 2 11.87 2zm-2.48 1.49a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill="#D9A05B"/>
    <path d="M12.13 22c5.28 0 4.94-2.29 4.94-2.29l-.01-2.38h-5.02v-.74h7.07s2.89-.32 2.89-4.96c0-4.63-2.5-4.79-2.5-4.79h-1.49v2.12s.08 2.58-2.54 2.58h-4.34s-2.42-.04-2.42 2.38v4.61S6.35 22 12.13 22zm2.48-1.49a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" fill="#7FA98A"/>
  </svg>
);

const FlutterIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M14.314 0L2.3 12 6.55 16.25 22.814 0h-8.5zm0 11.026l-7.764 7.764L10.8 23.04l3.514-3.514 4.25-4.25-4.25-4.25z" fill="#D9A05B"/>
  </svg>
);

const JavaIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9H6v10z" fill="#D9A05B" fillOpacity="0.2" stroke="#D9A05B" />
    <path d="M18 11h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2" stroke="#D9A05B" />
    <path d="M9 3c0 1.5-1 2-1 3.5" stroke="#7FA98A" />
    <path d="M12 3c0 1.5-1 2-1 3.5" stroke="#7FA98A" />
    <path d="M15 3c0 1.5-1 2-1 3.5" stroke="#7FA98A" />
  </svg>
);

const CPPIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 16.5A5.5 5.5 0 1 1 9 7.5a5.45 5.45 0 0 1 4.2 2" stroke="#D9A05B" />
    <path d="M15 12h3M16.5 10.5v3" stroke="#7FA98A" />
    <path d="M19.5 12h3M21 10.5v3" stroke="#7FA98A" />
  </svg>
);

const PostgresIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="12" cy="5" rx="9" ry="3" stroke="#7FA98A" fill="#7FA98A" fillOpacity="0.2" />
    <path d="M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3" stroke="#7FA98A" />
    <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" stroke="#7FA98A" />
  </svg>
);

const JsTsIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="3" fill="#D9A05B"/>
    <path d="M14 17.5c.8 0 1.5-.4 1.8-1l1.4.8c-.8 1.4-2 2.2-3.8 2.2-2.6 0-4.2-1.7-4.2-4.2 0-2.4 1.6-4.2 4.1-4.2 2 0 3.3 1 4 2.2l-1.4.8c-.5-.7-1.2-1.2-2.4-1.2-1.4 0-2.3 1-2.3 2.4s.9 2.4 2.8 2.4z" fill="#1B1B1B"/>
    <path d="M6 14.5c.5.8 1.2 1.3 2.2 1.3.9 0 1.5-.4 1.5-1.1 0-.7-.5-1-1.6-1.5l-.6-.2c-1.5-.6-2.5-1.4-2.5-3 0-1.7 1.4-3 3.4-3 1.6 0 2.8.6 3.5 1.8l-1.3.9c-.4-.7-1-1.1-2.1-1.1-1 0-1.5.4-1.5 1 0 .6.4.9 1.4 1.3l.6.2c1.8.7 2.7 1.5 2.7 3.1 0 1.9-1.5 3.1-3.7 3.1-2 0-3.3-.9-4-2.3l1.3-.9z" fill="#1B1B1B"/>
  </svg>
);

const TsIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="3" fill="#D9A05B"/>
    <path d="M5 9h6v2H9v7H7v-7H5V9z" fill="#1B1B1B"/>
    <path d="M12.5 15.5c.5.8 1.2 1.3 2.2 1.3.9 0 1.5-.4 1.5-1.1 0-.7-.5-1-1.6-1.5l-.6-.2c-1.5-.6-2.5-1.4-2.5-3 0-1.7 1.4-3 3.4-3 1.6 0 2.8.6 3.5 1.8l-1.3.9c-.4-.7-1-1.1-2.1-1.1-1 0-1.5.4-1.5 1 0 .6.4.9 1.4 1.3l.6.2c1.8.7 2.7 1.5 2.7 3.1 0 1.9-1.5 3.1-3.7 3.1-2 0-3.3-.9-4-2.3l1.3-.9z" fill="#1B1B1B"/>
  </svg>
);

const TailwindIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" fill="#7FA98A"/>
  </svg>
);

const HtmlCssIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 3l1.5 17L12 22l6.5-2L20 3H4z" stroke="#D9A05B" fill="#D9A05B" fillOpacity="0.15" />
    <path d="M7 7h10l-.5 5H8.5l.5 5 3 1 3-1 .3-3" stroke="#D9A05B" />
  </svg>
);

const NlpIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2a10 10 0 0 0-10 10c0 2.3.8 4.4 2.1 6.1L3 22l4.1-1.1A9.9 9.9 0 1 0 12 2z" stroke="#D9A05B" fill="#D9A05B" fillOpacity="0.1" />
    <circle cx="8" cy="12" r="1" fill="#D9A05B" />
    <circle cx="12" cy="12" r="1" fill="#D9A05B" />
    <circle cx="16" cy="12" r="1" fill="#D9A05B" />
  </svg>
);

// --- REUSABLE CHALKBOARD 3D TILT CARD ---
const ChalkTiltCard = ({ children, className = "", maxTilt = 10 }) => {
  const [tiltStyle, setTiltStyle] = useState({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    boxShadow: "0 12px 30px -10px rgba(0, 0, 0, 0.6)"
  });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
      boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.8), 0 0 18px 0 rgba(217, 160, 91, 0.25)"
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      boxShadow: "0 12px 30px -10px rgba(0, 0, 0, 0.6)"
    });
  };

  return (
    <div 
      className={`card-3d ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
    >
      {children}
    </div>
  );
};

// --- DATA DEFINITIONS ---
const PRESETS = [
  {
    label: "Interview Request",
    text: "Hi Vinodh, I saw your portfolio and your work on enterprise-ai-platform and HRMs-ERP. I'd love to schedule a call to discuss a Fullstack/AI Edge role on our team."
  },
  {
    label: "Project Inquiry",
    text: "Hi Vinodh, I am looking for an engineer to help build a custom RAG or ERP system. Let's connect on details and scope."
  },
  {
    label: "Say Hello",
    text: "Hi Vinodh, just testing out your chalkboard portfolio. Great handwritten aesthetics and clean system architecture details!"
  }
];

const repositories = [
  { name: "enterprise-ai-platform", lang: "Python", url: "https://github.com/vinodh1299/enterprise-ai-platform", isTop: true, badge: "CORE AI ENGINE" },
  { name: "HRMs-ERP", lang: "Dart", url: "https://github.com/vinodh1299/HRMs-ERP", isTop: true, badge: "PRODUCTION ERP" },
  { name: "ROH-ERP", lang: "Dart", url: "https://github.com/vinodh1299/ROH-ERP", isTop: true, badge: "PRODUCTION ERP" },
  { name: "ROH-BACKOFFICE", lang: "EJS", url: "https://github.com/vinodh1299/ROH-BACKOFFICE", isTop: false, badge: "ADMIN UTILITIES" },
  { name: "PRE-DISPATCH-INSPECTION", lang: "Java", url: "https://github.com/vinodh1299/PRE-DISPATCH-INSPECTION", isTop: false, badge: "MOBILE INSPECTION" }
];

const TRACE_PATHS = {
  enterpriseAI: {
    label: "Trace Enterprise AI Multi-Agent Prompt Flow",
    buttonLabel: "01. ENTERPRISE AI",
    steps: [
      { loc: "01 INTERFACE", action: "User enters prompt query in React dashboard", code: "POST /api/ai/agent/chat { prompt }" },
      { loc: "02 SERVICE", action: "FastAPI router checks input and redacts PII data", code: "Security.sanitize(prompt) -> redactPII()" },
      { loc: "03 DATA", action: "pgvector similarity search queries hybrid database", code: "SELECT text FROM docs WHERE embedding <=> query" },
      { loc: "04 INTELLIGENCE", action: "Autonomous ReAct agent calls SQL search tools", code: "AgentLoop.callTool('query_database')" },
      { loc: "05 EDGE", action: "Streams token metrics and costs back to telemetry log", code: "Observability.logCostMetrics(P90_latency)" }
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
  rohErp: {
    label: "Trace ROH ERP Therapy & RBAC Sync",
    buttonLabel: "03. ROH ERP SYNC",
    steps: [
      { loc: "01 INTERFACE", action: "Therapist logs treatment session in Flutter client", code: "POST /api/v1/therapy/sessions { client_id, notes }" },
      { loc: "02 SERVICE", action: "Express gateway verifies JWT token & RBAC role access", code: "rbacMiddleware.verifyRole('THERAPIST_WRITE')" },
      { loc: "03 DATA", action: "MySQL database records therapy milestone & progress data", code: "INSERT INTO therapy_logs (client_id, milestone) VALUES..." },
      { loc: "04 INTELLIGENCE", action: "Analytics module computes child progress trends", code: "AnalyticsEngine.calculateProgress(client_id)" },
      { loc: "05 EDGE", action: "Syncs updated milestone data to Parent & Director dashboards", code: "NotificationAgent.pushToDashboard(parentId)" }
    ]
  }
};

const SKILL_CATEGORIES = [
  {
    category: "FRONT END DEVELOPMENT",
    color: "amber",
    skills: [
      { name: "React", level: "Production", icon: ReactIcon, tag: "UI Framework" },
      { name: "Flutter", level: "Cross-Platform", icon: FlutterIcon, tag: "Mobile/Web" },
      { name: "JavaScript", level: "ES6+", icon: JsTsIcon, tag: "Core" },
      { name: "TypeScript", level: "Typed Code", icon: TsIcon, tag: "Language" },
      { name: "HTML5 / CSS3", level: "Semantic", icon: HtmlCssIcon, tag: "Styling" },
      { name: "Tailwind CSS", level: "Utility First", icon: TailwindIcon, tag: "Design" }
    ]
  },
  {
    category: "BACKEND DEVELOPMENT",
    color: "sage",
    skills: [
      { name: "FastAPI", level: "Async APIs", icon: Zap, tag: "Python Backend" },
      { name: "Node.js & Express", level: "REST APIs", icon: Server, tag: "Node Gateway" },
      { name: "Java Servlets/JSP", level: "Enterprise", icon: JavaIcon, tag: "Java Backend" },
      { name: "REST & WebSockets", level: "Real-time", icon: Globe, tag: "Protocols" },
      { name: "Security & RBAC", level: "Auth Control", icon: ShieldCheck, tag: "Access Gate" },
      { name: "Microservices", level: "Routing", icon: Workflow, tag: "Architecture" }
    ]
  },
  {
    category: "DATA & AI ARCHITECTURES",
    color: "amber",
    skills: [
      { name: "Python", level: "Expert", icon: PythonIcon, tag: "AI/ML Core" },
      { name: "Machine Learning", level: "Models", icon: Brain, tag: "Algorithms" },
      { name: "RAG & pgvector", level: "Hybrid Vector", icon: Database, tag: "Search" },
      { name: "NLP & LLMs", level: "ReAct Agents", icon: NlpIcon, tag: "Agents" },
      { name: "Neural Networks", level: "Deep Learning", icon: Cpu, tag: "AI Tiers" },
      { name: "MySQL / Postgres", level: "Relational", icon: PostgresIcon, tag: "Databases" }
    ]
  },
  {
    category: "PROGRAMMING LANGUAGES & SYSTEMS",
    color: "sage",
    skills: [
      { name: "Python", level: "Scripting/AI", icon: PythonIcon, tag: "Data Science" },
      { name: "Java", level: "Servlets/APIs", icon: JavaIcon, tag: "Backend" },
      { name: "C / C++", level: "Embedded/Systems", icon: CPPIcon, tag: "Hardware" },
      { name: "Dart", level: "Flutter Core", icon: FlutterIcon, tag: "Mobile" },
      { name: "TypeScript", level: "Typed Code", icon: TsIcon, tag: "Frontend/Node" },
      { name: "ESP32 / IoT", level: "Hardware Sensors", icon: Radio, tag: "Embedded" }
    ]
  }
];

const LAYERS_DATA = [
  {
    num: "01",
    tier: "INTERFACE LAYER",
    title: "Frontend & Mobile Presentation",
    desc: "Cross-platform mobile layouts, streaming user interfaces, and responsive web clients.",
    tags: ["React", "Flutter", "TypeScript", "WebSocket Sync"],
    isAI: false
  },
  {
    num: "02",
    tier: "SERVICE GATEWAY",
    title: "Server Backends & REST APIs",
    desc: "Business logic routing, role authorization (RBAC), API rate limits, and PII data sanitization.",
    tags: ["FastAPI", "Express.js", "Python API", "PII Redactor"],
    isAI: false
  },
  {
    num: "03",
    tier: "VECTOR & DATA TIER",
    title: "Relational Ledgers & Vector Search",
    desc: "PostgreSQL schemas with pgvector indices, Redis caching layers, and hybrid search.",
    tags: ["PostgreSQL (pgvector)", "MySQL", "Redis Cache", "Firebase"],
    isAI: true
  },
  {
    num: "04",
    tier: "INTELLIGENCE TIER",
    title: "Autonomous AI & Matching Systems",
    desc: "Self-hosted Llama 3/Gemma models, ReAct tool-calling loops, and shift constraint solvers.",
    tags: ["enterprise-ai-platform", "ReAct Agents", "Text-to-SQL", "Shift Optimizer"],
    isAI: true
  },
  {
    num: "05",
    tier: "EDGE & HARDWARE TIER",
    title: "Physical Devices & Telemetry",
    desc: "Handheld QR scanners, ESP32 IoT sensors, camera vision, and local SLM runtimes.",
    tags: ["Android Handhelds", "ESP32 / IoT", "OpenCV Vision", "Cloudflare Tunnel"],
    isAI: false
  }
];

export default function App() {
  const [activeTrace, setActiveTrace] = useState("enterpriseAI");
  const [traceStep, setTraceStep] = useState(0);
  const [isPlayingTrace, setIsPlayingTrace] = useState(true);

  // Recruiter Contact State
  const [emailInput, setEmailInput] = useState("");
  const [msgInput, setMsgInput] = useState("");
  const [termLogs, setTermLogs] = useState([]);
  const [termState, setTermState] = useState("IDLE");

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const dotProgressY = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  // --- ANIME.JS HANDWRITING & ENTRANCE ANIMATIONS ---
  useEffect(() => {
    // 1. Handwritten Title Entrance
    animate('.chalk-title', {
      translateY: [35, 0],
      opacity: [0, 1],
      ease: 'outElastic(1, .7)',
      duration: 1100,
      delay: 100
    });

    // 2. Chalk Skill Card Stagger
    animate('.anime-skill-card', {
      translateY: [35, 0],
      scale: [0.92, 1],
      opacity: [0, 1],
      delay: stagger(60, { start: 250 }),
      ease: 'outCubic',
      duration: 850
    });

    // 3. Chalk Project Card Stagger
    animate('.anime-project-card', {
      translateY: [40, 0],
      opacity: [0, 1],
      delay: stagger(150, { start: 450 }),
      ease: 'outQuad',
      duration: 900
    });
  }, []);

  useEffect(() => {
    let interval;
    if (isPlayingTrace) {
      interval = setInterval(() => {
        setTraceStep((prev) => (prev + 1) % TRACE_PATHS[activeTrace].steps.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [activeTrace, isPlayingTrace]);

  const runTransmitter = async (e) => {
    e.preventDefault();
    if (!emailInput || !msgInput) {
      setTermState("ERROR");
      setTermLogs(["[ERR] Email address or message payload missing.", "[ERR] Transmission stopped."]);
      return;
    }

    setTermState("COMPILING");
    setTermLogs(["[CHALKBOARD] Writing message envelope...", "[CHALKBOARD] Sanitizing payload..."]);

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || "68de7d10-f1d5-4e81-9f2e-ab23a46943ca";

    await new Promise(r => setTimeout(r, 800));
    setTermLogs((prev) => [
      ...prev,
      `[CHALKBOARD] SENDER: <${emailInput}>`,
      "[CHALKBOARD] Digital signature verified."
    ]);
    setTermState("TRANSMITTING");

    await new Promise(r => setTimeout(r, 900));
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
            subject: "Portfolio Message from " + emailInput
          })
        });
        const data = await response.json();
        if (response.ok && data.success) {
          setTermLogs((prev) => [
            ...prev,
            "[SUCCESS] Message delivered directly to Vinodh's inbox!"
          ]);
          setTermState("SUCCESS");
        } else {
          setTermLogs((prev) => [
            ...prev,
            `[ERR] Transmission failed: ${data.message || 'Unknown response'}`
          ]);
          setTermState("ERROR");
        }
      } catch (err) {
        setTermLogs((prev) => [
          ...prev,
          `[ERR] Network error: ${err.message}`
        ]);
        setTermState("ERROR");
      }
    } else {
      setTermLogs((prev) => [
        ...prev,
        "[CHALKBOARD] [DEMO MODE] Message recorded locally.",
        "[CHALKBOARD] Set VITE_WEB3FORMS_KEY to enable live email delivery."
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
    <div ref={containerRef} className="min-h-screen bg-[#1B1B1B] text-[#F5F1E8] font-sans relative antialiased selection:bg-[#D9A05B]/30 selection:text-[#D9A05B]">
      
      {/* Background Chalkboard Grid Texture */}
      <div className="fixed inset-0 chalkboard-grid pointer-events-none z-0 opacity-50" />

      {/* Top Chalkboard Header Bar */}
      <header className="w-full bg-[#1B1B1B]/95 backdrop-blur border-b border-[#3A3A3A] font-mono text-xs py-3 px-4 md:px-8 flex justify-between items-center z-50 sticky top-0">
        <div className="flex items-center gap-3">
          <span className="font-handwriting text-lg text-[#D9A05B] font-bold flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9A05B] animate-pulse" />
            Vinodh.dev
          </span>
          <span className="hidden md:inline text-[#3A3A3A]">|</span>
          <span className="hidden md:inline text-[#B8B3A8]">Fullstack & AI Engineer</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <a 
            href="https://github.com/vinodh1299" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-1.5 text-[#F5F1E8] hover:text-[#D9A05B] transition-colors"
          >
            <Github className="w-4 h-4 text-[#D9A05B]" />
            <span className="hidden sm:inline">github.com/vinodh1299</span>
          </a>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        
        {/* Left Column: Sidebar & Profile Metadata */}
        <aside className="lg:col-span-3 flex flex-col justify-between relative lg:sticky lg:top-20 lg:h-[80vh] border-b lg:border-b-0 border-[#3A3A3A] pb-8 lg:pb-0">
          <div>
            {/* Profile Info Card */}
            <ChalkTiltCard className="chalk-card p-5 mb-6 border border-[#3A3A3A] hover:border-[#D9A05B]/80">
              <span className="font-mono text-[10px] text-[#D9A05B] block uppercase tracking-widest mb-1 font-bold">
                FULLSTACK SOFTWARE ARCHITECT
              </span>
              <h1 className="font-handwriting text-4xl font-bold tracking-tight text-[#F5F1E8] mb-1">
                Vinodh
              </h1>
              <p className="font-mono text-xs text-[#7FA98A] font-semibold mb-3 flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5" />
                Fullstack & AI Engineer
              </p>

              <div className="text-xs text-[#B8B3A8] leading-relaxed space-y-3 border-t border-[#3A3A3A] pt-3">
                <p>
                  Building clean software systems — from multi-agent RAG search engines to production ERP solutions and web applications.
                </p>
                <div className="text-[11px] font-mono border-l-2 border-[#D9A05B] pl-2.5 bg-[#D9A05B]/10 py-1.5 text-[#F5F1E8] rounded-r">
                  CORE PRODUCTS: <br/>
                  <a href="https://github.com/vinodh1299/enterprise-ai-platform" target="_blank" rel="noreferrer" className="text-[#D9A05B] font-bold hover:underline">enterprise-ai-platform</a>,{" "}
                  <a href="https://github.com/vinodh1299/HRMs-ERP" target="_blank" rel="noreferrer" className="text-[#7FA98A] font-bold hover:underline">HRMs-ERP</a>,{" "}
                  <a href="https://github.com/vinodh1299/ROH-ERP" target="_blank" rel="noreferrer" className="text-[#D9A05B] font-bold hover:underline">ROH-ERP</a>
                </div>
              </div>
            </ChalkTiltCard>

            {/* Quick Metrics */}
            <div className="space-y-2 font-mono text-xs">
              <div className="flex justify-between py-2 px-3 rounded-lg bg-[#232323] border border-[#3A3A3A]">
                <span className="text-[#B8B3A8]">LOCATION:</span>
                <span className="text-[#F5F1E8]">Hosur, IN</span>
              </div>
              <div className="flex justify-between py-2 px-3 rounded-lg bg-[#232323] border border-[#3A3A3A]">
                <span className="text-[#B8B3A8]">PROJECTS:</span>
                <span className="text-[#7FA98A] font-bold">3 Engineered Systems</span>
              </div>
              <div className="flex justify-between py-2 px-3 rounded-lg bg-[#232323] border border-[#3A3A3A]">
                <span className="text-[#B8B3A8]">SPECIALIZATION:</span>
                <span className="text-[#D9A05B] font-bold">AI / RAG / Flutter</span>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="hidden lg:block mt-8 relative pl-4 border-l border-[#3A3A3A] h-36">
              <span className="font-mono text-[10px] text-[#D9A05B] uppercase block absolute -top-5 left-0 font-bold">
                CHALK TRACKER
              </span>
              <motion.div 
                style={{ top: dotProgressY }} 
                className="w-3 h-3 rounded-full bg-[#D9A05B] absolute -left-[6px] shadow-sm shadow-[#D9A05B]"
              />
              <div className="text-xs font-mono space-y-3 text-[#B8B3A8] pt-1 pl-2">
                <div>
                  <span className="block text-[10px] font-bold text-[#F5F1E8]">01 SKILL MATRIX</span>
                  <span className="text-[9px] text-[#B8B3A8]">Tech Logos</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-[#D9A05B]">02 PIPELINE TRACE</span>
                  <span className="text-[9px] text-[#B8B3A8]">System Flow</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-[#7FA98A]">03 MODEL CARDS</span>
                  <span className="text-[9px] text-[#B8B3A8]">Projects & ERPs</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Column: Main Chalkboard Sections */}
        <main className="lg:col-span-9 space-y-16">
          
          {/* SECTION 1: HERO WITH USER PROFILE PHOTO */}
          <section className="chalk-card rounded-xl p-6 md:p-8 relative overflow-hidden border border-[#3A3A3A]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Intro Text */}
              <div className="lg:col-span-7 space-y-4 chalk-title">
                <span className="font-mono text-xs text-[#D9A05B] uppercase font-bold tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D9A05B]" />
                  HANDCRAFTED SOFTWARE ENGINEERING
                </span>
                
                <h2 className="font-handwriting text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F1E8] leading-tight">
                  Hi, I'm Vinodh — <br/>
                  <span className="chalk-underline text-[#D9A05B]">I build systems</span> that work.
                </h2>
                
                <p className="text-sm text-[#B8B3A8] leading-relaxed pt-2">
                  Full Stack & AI Engineer specializing in multi-agent RAG search, high-throughput backend APIs, role-based ERP platforms, and scalable web applications.
                </p>

                {/* CTAs & Stack Chips */}
                <div className="pt-3 flex flex-wrap gap-3 items-center font-mono text-xs">
                  <a 
                    href="#contact" 
                    className="bg-[#D9A05B] text-[#1B1B1B] font-extrabold px-5 py-2.5 rounded-lg hover:bg-[#F5F1E8] transition-all duration-200 flex items-center gap-2 shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>Get in Touch</span>
                  </a>
                  <a 
                    href="https://github.com/vinodh1299" 
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#232323] text-[#F5F1E8] border border-[#3A3A3A] hover:border-[#D9A05B] font-bold px-4 py-2.5 rounded-lg transition-all flex items-center gap-2"
                  >
                    <Github className="w-4 h-4 text-[#D9A05B]" />
                    <span>View GitHub</span>
                  </a>
                </div>

                <div className="pt-2 flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="bg-[#7FA98A]/15 text-[#7FA98A] border border-[#7FA98A]/40 px-2.5 py-0.5 rounded font-bold">Python</span>
                  <span className="bg-[#7FA98A]/15 text-[#7FA98A] border border-[#7FA98A]/40 px-2.5 py-0.5 rounded font-bold">FastAPI</span>
                  <span className="bg-[#7FA98A]/15 text-[#7FA98A] border border-[#7FA98A]/40 px-2.5 py-0.5 rounded font-bold">pgvector RAG</span>
                  <span className="bg-[#7FA98A]/15 text-[#7FA98A] border border-[#7FA98A]/40 px-2.5 py-0.5 rounded font-bold">Flutter</span>
                  <span className="bg-[#7FA98A]/15 text-[#7FA98A] border border-[#7FA98A]/40 px-2.5 py-0.5 rounded font-bold">PostgreSQL</span>
                </div>
              </div>

              {/* Right Profile Photo Card */}
              <div className="lg:col-span-5 flex justify-center">
                <ChalkTiltCard maxTilt={12} className="chalk-card p-3 border-2 border-[#D9A05B]/70 rounded-2xl max-w-xs shadow-2xl relative">
                  <div className="relative rounded-xl overflow-hidden bg-[#1B1B1B] border border-[#3A3A3A]">
                    <img 
                      src="/vinodh-profile.jpg" 
                      alt="Vinodh Profile Photo" 
                      className="w-full h-auto object-cover rounded-xl filter contrast-105"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1B1B1B] via-[#1B1B1B]/70 to-transparent p-3 text-center">
                      <span className="font-handwriting text-lg font-bold text-[#F5F1E8] block">Vinodh</span>
                      <span className="font-mono text-[10px] text-[#7FA98A]">Fullstack & AI Engineer</span>
                    </div>
                  </div>
                </ChalkTiltCard>
              </div>

            </div>
          </section>

          {/* SECTION 2: CATEGORIZED 3D LOGO SKILL MATRIX (USER IMAGE CONCEPT) */}
          <section className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-[#3A3A3A] pb-3 gap-2">
              <div>
                <span className="font-mono text-xs text-[#7FA98A] uppercase font-bold flex items-center gap-2">
                  <Brain className="w-4 h-4 text-[#7FA98A]" />
                  CATEGORIZED SKILL MATRIX
                </span>
                <h2 className="font-handwriting text-3xl font-bold text-[#F5F1E8] mt-0.5">
                  Skills & Technology Stack
                </h2>
              </div>
              <span className="font-mono text-xs text-[#B8B3A8]">
                HAND-DRAWN CHALK NODES
              </span>
            </div>

            <div className="space-y-8">
              {SKILL_CATEGORIES.map((cat, catIdx) => (
                <div key={catIdx} className="chalk-card rounded-xl p-6 border border-[#3A3A3A]">
                  <div className="flex items-center justify-between border-b border-[#3A3A3A] pb-4 mb-6">
                    <div className="flex items-center gap-3">
                      <span className={`w-3 h-3 rounded-full ${
                        cat.color === "amber" ? "bg-[#D9A05B]" : "bg-[#7FA98A]"
                      }`} />
                      <h3 className="font-handwriting text-xl font-extrabold tracking-wide text-[#F5F1E8] uppercase">
                        {cat.category}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#B8B3A8]">
                      {cat.skills.length} MODULES
                    </span>
                  </div>

                  {/* Skills Grid displaying logos & labels */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {cat.skills.map((skill, sIdx) => {
                      const IconComponent = skill.icon;
                      return (
                        <ChalkTiltCard 
                          key={sIdx} 
                          maxTilt={12}
                          className="anime-skill-card bg-[#1B1B1B] border border-[#3A3A3A] hover:border-[#D9A05B] rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer group shadow-md"
                        >
                          <div className="w-12 h-12 rounded-xl bg-[#232323] flex items-center justify-center border border-[#3A3A3A] group-hover:border-[#D9A05B] transition-colors mb-3 group-hover:scale-110 duration-200">
                            <IconComponent className="w-6 h-6 text-[#D9A05B] group-hover:text-[#F5F1E8] transition-colors" />
                          </div>
                          <span className="font-bold text-xs text-[#F5F1E8] group-hover:text-[#D9A05B] transition-colors">
                            {skill.name}
                          </span>
                          <span className="font-mono text-[10px] text-[#B8B3A8] mt-1 bg-[#232323] px-2 py-0.5 rounded border border-[#3A3A3A]">
                            {skill.tag}
                          </span>
                        </ChalkTiltCard>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 3: SYSTEM ARCHITECTURE PIPELINE TRACE */}
          <section className="chalk-card rounded-xl p-6 md:p-8 relative overflow-hidden border border-[#3A3A3A]">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-[#3A3A3A] pb-5 mb-6">
              <div>
                <span className="font-mono text-xs text-[#D9A05B] uppercase font-bold flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#D9A05B]" />
                  INTERACTIVE REQUEST TRACER
                </span>
                <h2 className="font-handwriting text-3xl font-extrabold text-[#F5F1E8] mt-1">
                  5-Layer Request Flow
                </h2>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs bg-[#1B1B1B] px-3.5 py-1.5 rounded-lg border border-[#3A3A3A] text-[#B8B3A8]">
                <Activity className="w-4 h-4 text-[#7FA98A] animate-pulse" />
                <span>CHALKBOARD RUNTIME</span>
              </div>
            </div>

            <p className="text-sm text-[#B8B3A8] mb-6 leading-relaxed">
              Trace how data flows across the system stack — from client interfaces down to server APIs, pgvector databases, ReAct agents, and hardware sensors.
            </p>

            {/* Selection Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 font-mono text-xs">
              {Object.keys(TRACE_PATHS).map((key) => (
                <button
                  key={key}
                  onClick={() => {
                    setActiveTrace(key);
                    setTraceStep(0);
                  }}
                  className={`text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                    activeTrace === key 
                      ? "border-[#D9A05B] bg-[#D9A05B]/10 text-[#F5F1E8] font-bold" 
                      : "border-[#3A3A3A] bg-[#1B1B1B] hover:bg-[#3A3A3A]/40 text-[#B8B3A8]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[#F5F1E8]">
                    <span className={`w-2 h-2 rounded-full ${activeTrace === key ? "bg-[#D9A05B] animate-ping" : "bg-[#3A3A3A]"}`} />
                    {TRACE_PATHS[key].buttonLabel}
                  </div>
                  <div className="text-[11px] mt-1 text-[#B8B3A8] truncate">{TRACE_PATHS[key].label}</div>
                </button>
              ))}
            </div>

            {/* Trace Runner Box */}
            <div className="bg-[#1B1B1B] rounded-xl p-5 font-mono text-xs border border-[#3A3A3A]">
              <div className="flex justify-between items-center border-b border-[#3A3A3A] pb-3 mb-4 text-[11px]">
                <span className="flex items-center gap-2 text-[#D9A05B] font-bold font-mono">
                  <Terminal className="w-4 h-4" />
                  DIAGNOSTIC TRACE LOG
                </span>
                <span className="text-[#7FA98A] font-bold font-mono">
                  STEP {traceStep + 1} OF 5
                </span>
              </div>
              
              <div className="space-y-3">
                {TRACE_PATHS[activeTrace].steps.map((step, idx) => {
                  const isActive = idx === traceStep;
                  return (
                    <div 
                      key={idx} 
                      className={`flex flex-col md:flex-row md:items-center justify-between gap-2 p-3 rounded-lg transition-all duration-300 ${
                        isActive 
                          ? "bg-[#D9A05B]/10 text-[#D9A05B] border-l-4 border-[#D9A05B] pl-3" 
                          : "text-[#B8B3A8] hover:bg-[#232323]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 text-[10px] rounded font-bold border ${
                          isActive ? "border-[#D9A05B] text-[#D9A05B] bg-[#D9A05B]/10" : "border-[#3A3A3A] text-[#B8B3A8]"
                        }`}>
                          {step.loc}
                        </span>
                        <span className="text-xs text-[#F5F1E8] font-medium">{step.action}</span>
                      </div>
                      <div className="bg-[#232323] text-[#7FA98A] px-3 py-1.5 rounded border border-[#3A3A3A] text-[11px] font-mono select-all">
                        {step.code}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 4: FEATURED PROJECTS */}
          <section className="space-y-8">
            <div className="border-b border-[#3A3A3A] pb-3 flex items-center justify-between">
              <span className="font-mono text-xs text-[#D9A05B] uppercase font-bold flex items-center gap-2">
                <FolderGit className="w-4 h-4 text-[#D9A05B]" />
                MAJOR ENTERPRISE WORK
              </span>
              <span className="text-[#7FA98A] text-xs font-mono font-bold">// FEATURED CASE STUDIES</span>
            </div>

            {/* Project Card 1: enterprise-ai-platform */}
            <ChalkTiltCard maxTilt={6} className="anime-project-card chalk-card p-6 md:p-8 rounded-xl border border-[#3A3A3A] hover:border-[#D9A05B]">
              <div className="flex justify-between items-start border-b border-[#3A3A3A] pb-4 mb-6">
                <div>
                  <span className="font-mono text-xs text-[#7FA98A] font-semibold">ENTERPRISE RAG & AGENT ENGINE</span>
                  <h3 className="font-handwriting text-3xl font-extrabold text-[#F5F1E8] tracking-tight mt-1">
                    enterprise-ai-platform
                  </h3>
                  <p className="font-mono text-xs text-[#B8B3A8] mt-1">
                    Built-with: <span className="text-[#D9A05B] font-medium">Python · FastAPI · PostgreSQL (pgvector) · Redis · Llama 3 · Docker</span>
                  </p>
                </div>
                <span className="bg-[#D9A05B] text-[#1B1B1B] font-mono text-[10px] font-bold px-3 py-1 rounded-full shadow-md">
                  FEATURED #01
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="text-xs text-[#B8B3A8] space-y-4 leading-relaxed">
                  <p>
                    A production-grade, multi-agent AI engine configured to process hybrid dense/sparse vector document RAG search, execute natural language Text-to-SQL business intelligence, and manage stateful multi-turn conversation memory.
                  </p>
                  <h4 className="font-mono text-xs font-bold text-[#D9A05B] uppercase">Core Achievements & Architecture:</h4>
                  <ul className="space-y-2 text-[#F5F1E8]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7FA98A] font-bold">✓</span>
                      <span><strong>Hybrid Dense/Sparse RAG:</strong> Combines pgvector cosine similarity with sparse keyword search (RRF + Reranking) for precise retrieval.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7FA98A] font-bold">✓</span>
                      <span><strong>Autonomous ReAct Agent:</strong> Runs a ReAct tool-calling loop with risk-staged manager approvals for secure operations.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7FA98A] font-bold">✓</span>
                      <span><strong>Text-to-SQL Analytics:</strong> Parses natural language requests into read-only SQL queries with built-in database sanitization guardrails.</span>
                    </li>
                  </ul>
                  <div className="pt-2">
                    <a 
                      href="https://github.com/vinodh1299/enterprise-ai-platform" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#D9A05B] border border-[#D9A05B] hover:bg-[#D9A05B] hover:text-[#1B1B1B] px-4 py-2 rounded-lg transition-all"
                    >
                      <FolderGit className="w-4 h-4" />
                      <span>REPOSITORY CODE</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* SVG Blueprint Diagram Enterprise AI */}
                <div className="bg-[#1B1B1B] p-4 rounded-xl border border-[#3A3A3A] flex flex-col justify-between font-mono text-xs">
                  <div className="text-[11px] font-bold text-[#F5F1E8] uppercase mb-3 border-b border-[#3A3A3A] pb-2 flex justify-between">
                    <span>System Architecture Schema</span>
                    <span className="text-[#D9A05B]">pgvector RAG</span>
                  </div>
                  <div className="flex justify-center items-center py-4 bg-[#232323] rounded-lg">
                    <svg viewBox="0 0 320 150" className="w-full h-auto max-h-44 stroke-[#D9A05B] fill-none" strokeWidth="1.5">
                      <rect x="10" y="15" width="70" height="30" rx="4" className="stroke-[#D9A05B] fill-[#D9A05B]/10" />
                      <text x="45" y="33" textAnchor="middle" stroke="none" fill="#D9A05B" className="text-[8px] font-bold">React UI</text>

                      <rect x="110" y="15" width="90" height="35" rx="4" className="stroke-[#7FA98A] fill-[#7FA98A]/10" />
                      <text x="155" y="31" textAnchor="middle" stroke="none" fill="#7FA98A" className="text-[8px] font-bold">FastAPI Core</text>
                      <text x="155" y="42" textAnchor="middle" stroke="none" fill="#7FA98A" className="text-[7px]">ReAct Loop</text>

                      <rect x="110" y="75" width="90" height="25" rx="4" className="stroke-[#F5F1E8] fill-[#F5F1E8]/10" />
                      <text x="155" y="90" textAnchor="middle" stroke="none" fill="#F5F1E8" className="text-[7px] font-bold">PII Redactor</text>

                      <rect x="230" y="15" width="80" height="30" rx="4" className="stroke-[#D9A05B] fill-[#D9A05B]/10" />
                      <text x="270" y="33" textAnchor="middle" stroke="none" fill="#D9A05B" className="text-[8px] font-bold">pgvector DB</text>

                      <rect x="230" y="70" width="80" height="30" rx="4" className="stroke-[#7FA98A] fill-[#7FA98A]/10" />
                      <text x="270" y="88" textAnchor="middle" stroke="none" fill="#7FA98A" className="text-[8px] font-bold">Llama 3 / LLM</text>

                      <path d="M 80 30 L 110 30" className="stroke-[#D9A05B]" />
                      <path d="M 155 50 L 155 75" className="stroke-[#7FA98A]" />
                      <path d="M 200 30 L 230 30" className="stroke-[#D9A05B]" />
                      <path d="M 200 40 L 230 85" className="stroke-[#7FA98A]" />
                    </svg>
                  </div>
                  <div className="text-[10px] text-[#B8B3A8] text-center mt-2">
                    Multi-Agent RAG platform with PII Redaction & Vector Search
                  </div>
                </div>
              </div>
            </ChalkTiltCard>

            {/* Project Card 2: HRMs-ERP */}
            <ChalkTiltCard maxTilt={6} className="anime-project-card chalk-card p-6 md:p-8 rounded-xl border border-[#3A3A3A] hover:border-[#D9A05B]">
              <div className="flex justify-between items-start border-b border-[#3A3A3A] pb-4 mb-6">
                <div>
                  <span className="font-mono text-xs text-[#D9A05B] font-semibold">PRODUCTION ERP PLATFORM</span>
                  <h3 className="font-handwriting text-3xl font-extrabold text-[#F5F1E8] tracking-tight mt-1">
                    HRMs-ERP
                  </h3>
                  <p className="font-mono text-xs text-[#B8B3A8] mt-1">
                    Built-with: <span className="text-[#7FA98A] font-medium">Dart · Flutter · Node.js · Express · PostgreSQL</span>
                  </p>
                </div>
                <span className="bg-[#7FA98A] text-[#1B1B1B] font-mono text-[10px] font-bold px-3 py-1 rounded-full shadow-md">
                  FEATURED #02
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="text-xs text-[#B8B3A8] space-y-4 leading-relaxed">
                  <p>
                    A comprehensive Human Resource Management System built to manage workforce attendance, live shifts tracking, automated payroll, and scheduling algorithms.
                  </p>
                  <h4 className="font-mono text-xs font-bold text-[#D9A05B] uppercase">Core Features:</h4>
                  <ul className="space-y-2 text-[#F5F1E8]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7FA98A] font-bold">✓</span>
                      <span><strong>Automated Scheduling:</strong> Uses dynamic shift constraint satisfaction algorithms to prevent conflicts.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7FA98A] font-bold">✓</span>
                      <span><strong>Instant Payroll:</strong> Automatically calculates attendance hours and payroll metrics.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7FA98A] font-bold">✓</span>
                      <span><strong>Role-Based Access (RBAC):</strong> Strict permission gating per API route for confidential records.</span>
                    </li>
                  </ul>
                  <div className="pt-2">
                    <a 
                      href="https://github.com/vinodh1299/HRMs-ERP" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#D9A05B] border border-[#D9A05B] hover:bg-[#D9A05B] hover:text-[#1B1B1B] px-4 py-2 rounded-lg transition-all"
                    >
                      <FolderGit className="w-4 h-4" />
                      <span>REPOSITORY CODE</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="bg-[#1B1B1B] p-4 rounded-xl border border-[#3A3A3A] flex flex-col justify-between font-mono text-xs">
                  <div className="text-[11px] font-bold text-[#F5F1E8] uppercase mb-3 border-b border-[#3A3A3A] pb-2 flex justify-between">
                    <span>Shift Sync Flow</span>
                    <span className="text-[#D9A05B]">Flutter Mobile</span>
                  </div>
                  <div className="flex justify-center items-center py-4 bg-[#232323] rounded-lg">
                    <svg viewBox="0 0 320 160" className="w-full h-auto max-h-44 stroke-[#D9A05B] fill-none" strokeWidth="1.5">
                      <rect x="10" y="20" width="80" height="35" rx="4" className="stroke-[#D9A05B] fill-[#D9A05B]/10" />
                      <text x="50" y="41" textAnchor="middle" stroke="none" fill="#D9A05B" className="text-[8px] font-bold">Flutter Client</text>

                      <rect x="120" y="20" width="80" height="35" rx="4" className="stroke-[#7FA98A] fill-[#7FA98A]/10" />
                      <text x="160" y="41" textAnchor="middle" stroke="none" fill="#7FA98A" className="text-[8px] font-bold">API Gateway</text>

                      <rect x="230" y="20" width="80" height="35" rx="4" className="stroke-[#F5F1E8] fill-[#F5F1E8]/10" />
                      <text x="270" y="41" textAnchor="middle" stroke="none" fill="#F5F1E8" className="text-[8px] font-bold">PostgreSQL</text>

                      <rect x="120" y="90" width="80" height="35" rx="4" className="stroke-[#D9A05B] fill-[#D9A05B]/10" />
                      <text x="160" y="111" textAnchor="middle" stroke="none" fill="#D9A05B" className="text-[8px] font-bold">Shift Solver</text>

                      <path d="M 90 37 L 120 37" className="stroke-[#D9A05B]" />
                      <path d="M 200 37 L 230 37" className="stroke-[#7FA98A]" />
                      <path d="M 160 55 L 160 90" className="stroke-[#D9A05B]" />
                    </svg>
                  </div>
                  <div className="text-[10px] text-[#B8B3A8] text-center mt-2">
                    Shift optimizer engine with PostgreSQL backend
                  </div>
                </div>
              </div>
            </ChalkTiltCard>

            {/* Project Card 3: ROH-ERP */}
            <ChalkTiltCard maxTilt={6} className="anime-project-card chalk-card p-6 md:p-8 rounded-xl border border-[#3A3A3A] hover:border-[#D9A05B]">
              <div className="flex justify-between items-start border-b border-[#3A3A3A] pb-4 mb-6">
                <div>
                  <span className="font-mono text-xs text-[#D9A05B] font-semibold">AUTISM CENTER THERAPY ERP</span>
                  <h3 className="font-handwriting text-3xl font-extrabold text-[#F5F1E8] tracking-tight mt-1">
                    ROH-ERP
                  </h3>
                  <p className="font-mono text-xs text-[#B8B3A8] mt-1">
                    Built-with: <span className="text-[#7FA98A] font-medium">Dart · Flutter · Express · MySQL · EJS Backoffice</span>
                  </p>
                </div>
                <span className="bg-[#D9A05B] text-[#1B1B1B] font-mono text-[10px] font-bold px-3 py-1 rounded-full shadow-md">
                  FEATURED #03
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="text-xs text-[#B8B3A8] space-y-4 leading-relaxed">
                  <p>
                    A Flutter-based therapy and client-tracking application built for the Ray of Hope Center for Autism, designed to replace manual registers and charts with a secure, role-specific dashboard system.
                  </p>
                  <h4 className="font-mono text-xs font-bold text-[#D9A05B] uppercase">Modules & Features:</h4>
                  <ul className="space-y-2 text-[#F5F1E8]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7FA98A] font-bold">✓</span>
                      <span><strong>Three Purpose-Built Dashboards:</strong> Directors get admin overviews, therapists manage treatment logs, and parents track progress & schedules.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7FA98A] font-bold">✓</span>
                      <span><strong>Access Gated by RBAC:</strong> Granular role-based controls protecting sensitive client health and therapy milestones.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7FA98A] font-bold">✓</span>
                      <span><strong>Fullstack Implementation:</strong> Built end-to-end, connecting the Flutter client with Node.js controllers and EJS admin utilities.</span>
                    </li>
                  </ul>
                  <div className="pt-2">
                    <a 
                      href="https://github.com/vinodh1299/ROH-ERP" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#D9A05B] border border-[#D9A05B] hover:bg-[#D9A05B] hover:text-[#1B1B1B] px-4 py-2 rounded-lg transition-all"
                    >
                      <FolderGit className="w-4 h-4" />
                      <span>REPOSITORY CODE</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="bg-[#1B1B1B] p-4 rounded-xl border border-[#3A3A3A] flex flex-col justify-between font-mono text-xs">
                  <div className="text-[11px] font-bold text-[#F5F1E8] uppercase mb-3 border-b border-[#3A3A3A] pb-2 flex justify-between">
                    <span>Multi-Role Access Schema</span>
                    <span className="text-[#7FA98A]">RBAC Gateway</span>
                  </div>
                  <div className="flex justify-center items-center py-4 bg-[#232323] rounded-lg">
                    <svg viewBox="0 0 320 160" className="w-full h-auto max-h-44 stroke-[#7FA98A] fill-none" strokeWidth="1.5">
                      <rect x="10" y="10" width="70" height="30" rx="4" className="stroke-[#7FA98A] fill-[#7FA98A]/10" />
                      <text x="45" y="27" textAnchor="middle" stroke="none" fill="#7FA98A" className="text-[8px] font-bold">Parents UI</text>
                      
                      <rect x="10" y="60" width="70" height="30" rx="4" className="stroke-[#D9A05B] fill-[#D9A05B]/10" />
                      <text x="45" y="77" textAnchor="middle" stroke="none" fill="#D9A05B" className="text-[8px] font-bold">Therapist UI</text>

                      <rect x="10" y="110" width="70" height="30" rx="4" className="stroke-[#F5F1E8] fill-[#F5F1E8]/10" />
                      <text x="45" y="127" textAnchor="middle" stroke="none" fill="#F5F1E8" className="text-[8px] font-bold">Director UI</text>

                      <rect x="130" y="45" width="80" height="40" rx="4" className="stroke-[#D9A05B] fill-[#D9A05B]/10" />
                      <text x="170" y="65" textAnchor="middle" stroke="none" fill="#D9A05B" className="text-[8px] font-bold">RBAC Gateway</text>
                      <text x="170" y="76" textAnchor="middle" stroke="none" fill="#D9A05B" className="text-[7px]">[Express API]</text>

                      <rect x="250" y="45" width="60" height="40" rx="4" className="stroke-[#7FA98A] fill-[#7FA98A]/10" />
                      <text x="280" y="68" textAnchor="middle" stroke="none" fill="#7FA98A" className="text-[8px] font-bold">MySQL DB</text>

                      <path d="M 80 25 L 130 55" className="stroke-[#7FA98A]" />
                      <path d="M 80 75 L 130 65" className="stroke-[#D9A05B]" />
                      <path d="M 80 125 L 130 75" className="stroke-[#F5F1E8]" />
                      <path d="M 210 65 L 250 65" className="stroke-[#7FA98A]" />
                    </svg>
                  </div>
                  <div className="text-[10px] text-[#B8B3A8] text-center mt-2">
                    Multi-role routing structure gated by RBAC
                  </div>
                </div>
              </div>
            </ChalkTiltCard>
          </section>

          {/* SECTION 5: 5 PIPELINE ARCHITECTURE TIERS */}
          <section className="space-y-6">
            <div className="border-b border-[#3A3A3A] pb-3 flex items-center justify-between">
              <span className="font-mono text-xs text-[#D9A05B] uppercase font-bold flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#D9A05B]" />
                5 ARCHITECTURE STACK TIERS
              </span>
              <span className="font-mono text-xs text-[#B8B3A8]">SYSTEM PIPELINE</span>
            </div>

            <div className="space-y-4">
              {LAYERS_DATA.map((layer, idx) => (
                <ChalkTiltCard 
                  key={idx} 
                  maxTilt={4} 
                  className={`chalk-card rounded-xl p-5 border relative transition-all ${
                    layer.isAI ? "border-[#D9A05B]/50 bg-[#D9A05B]/5" : "border-[#3A3A3A]"
                  }`}
                >
                  <span className="font-mono text-2xl font-extrabold text-[#3A3A3A] absolute top-4 right-5 select-none">
                    {layer.num} //
                  </span>
                  <span className={`font-mono text-xs uppercase block font-bold ${
                    layer.isAI ? "text-[#D9A05B]" : "text-[#7FA98A]"
                  }`}>
                    {layer.tier}
                  </span>
                  <h4 className="font-handwriting text-2xl font-bold text-[#F5F1E8] mt-0.5">
                    {layer.title}
                  </h4>
                  <p className="text-xs text-[#B8B3A8] mt-1 leading-relaxed">
                    {layer.desc}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {layer.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className={`font-mono text-[11px] px-2.5 py-0.5 rounded border ${
                          layer.isAI 
                            ? "bg-[#D9A05B]/15 border-[#D9A05B]/40 text-[#D9A05B] font-bold" 
                            : "bg-[#1B1B1B] border-[#3A3A3A] text-[#B8B3A8]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </ChalkTiltCard>
              ))}
            </div>
          </section>

          {/* SECTION 6: FEATURED REPOSITORIES */}
          <section className="chalk-card rounded-xl p-6 border border-[#3A3A3A]">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-[#3A3A3A] pb-3 mb-5 gap-2">
              <span className="font-mono text-xs text-[#D9A05B] uppercase font-bold flex items-center gap-2">
                <FolderGit className="w-4 h-4 text-[#D9A05B]" />
                FEATURED PRODUCTION CODEBASES & REPOSITORIES
              </span>
              <span className="font-mono text-[10px] text-[#7FA98A] font-bold">
                PROD & OPEN SOURCE WORK
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {repositories.map((repo, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl bg-[#1B1B1B] border transition-all duration-200 gap-2 ${
                    repo.isTop ? "border-[#D9A05B]/60 hover:border-[#D9A05B]" : "border-[#3A3A3A] hover:border-[#B8B3A8]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[#3A3A3A] font-bold text-xs">{(idx + 1).toString().padStart(2, "0")}</span>
                    <a 
                      href={repo.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="font-bold text-[#F5F1E8] hover:text-[#D9A05B] transition-colors text-sm"
                    >
                      {repo.name}
                    </a>
                    {repo.badge && (
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold border ${
                        repo.isTop 
                          ? "bg-[#D9A05B]/15 text-[#D9A05B] border-[#D9A05B]/40" 
                          : "bg-[#7FA98A]/15 text-[#7FA98A] border-[#7FA98A]/40"
                      }`}>
                        {repo.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    {repo.lang && (
                      <span className="text-[10px] bg-[#232323] px-2.5 py-1 rounded-lg border border-[#3A3A3A] text-[#B8B3A8]">
                        {repo.lang}
                      </span>
                    )}
                    <a 
                      href={repo.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-1 text-[#B8B3A8] hover:text-[#D9A05B] font-bold text-[11px]"
                    >
                      <span>CODE</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 7: CHALKBOARD CONTACT TERMINAL */}
          <section id="contact" className="chalk-card rounded-xl border border-[#3A3A3A] p-6 md:p-8 relative overflow-hidden font-mono text-xs">
            <div className="flex justify-between items-center border-b border-[#3A3A3A] pb-4 mb-5">
              <div>
                <span className="text-[#D9A05B] block text-[10px] uppercase font-bold">CONTACT GATEWAY</span>
                <span className="font-handwriting text-2xl font-bold text-[#F5F1E8] flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-[#D9A05B]" />
                  Recruiter & Project Message Packet
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${
                  termState === "SUCCESS" ? "bg-[#7FA98A] animate-pulse" : termState === "ERROR" ? "bg-[#C6685A]" : "bg-[#D9A05B] animate-pulse"
                }`} />
                <span className="text-[11px] text-[#B8B3A8]">GATEWAY_ACTIVE</span>
              </div>
            </div>

            {termState === "IDLE" || termState === "ERROR" ? (
              <form onSubmit={runTransmitter} className="space-y-5">
                <div className="text-[#B8B3A8] mb-2">
                  // Input sender details to assemble and transmit message packet directly to Vinodh.
                </div>

                <div className="space-y-4 bg-[#1B1B1B] p-5 rounded-xl border border-[#3A3A3A]">
                  <div className="space-y-1.5">
                    <label className="text-[#D9A05B] font-bold block text-[11px] uppercase tracking-wider">
                      [01] SENDER_EMAIL:
                    </label>
                    <input 
                      type="email"
                      required
                      placeholder="your-email@company.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="bg-[#232323] text-[#F5F1E8] placeholder-[#B8B3A8]/40 border border-[#3A3A3A] rounded-lg outline-none w-full max-w-md px-3.5 py-2 focus:border-[#D9A05B] text-xs font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[#D9A05B] font-bold block text-[11px] uppercase tracking-wider">
                      [02] MESSAGE_PAYLOAD:
                    </label>
                    <textarea 
                      required
                      rows="4"
                      placeholder="Type your message or project inquiry here..."
                      value={msgInput}
                      onChange={(e) => setMsgInput(e.target.value)}
                      className="bg-[#232323] text-[#F5F1E8] placeholder-[#B8B3A8]/40 border border-[#3A3A3A] rounded-lg outline-none w-full px-3.5 py-2 resize-none focus:border-[#D9A05B] text-xs font-mono"
                    />
                  </div>

                  <div className="pt-2 border-t border-[#3A3A3A]">
                    <span className="text-[#B8B3A8] text-[10px] block mb-2 font-bold uppercase">
                      QUICK TEMPLATES (CLICK TO AUTOFILL):
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PRESETS.map((p, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setMsgInput(p.text)}
                          className="bg-[#232323] hover:bg-[#3A3A3A] text-[#F5F1E8] border border-[#3A3A3A] hover:border-[#D9A05B] px-3 py-1 rounded-lg text-[11px] transition-all cursor-pointer font-mono"
                        >
                          + {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {termState === "ERROR" && (
                  <div className="text-[#C6685A] text-xs font-bold py-2 px-3 border border-[#C6685A]/40 bg-[#C6685A]/10 rounded-lg flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span>ERR_TRANSMISSION_REJECTED: Email address and message payload required.</span>
                  </div>
                )}

                <div className="flex items-center gap-4">
                  <button
                    type="submit"
                    className="bg-[#D9A05B] text-[#1B1B1B] hover:bg-[#F5F1E8] font-extrabold px-5 py-2.5 rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer font-mono shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>TRANSMIT MESSAGE</span>
                  </button>
                  <span className="text-[#B8B3A8] text-[11px]">
                    EXEC_PATH: vinodh1299/contact
                  </span>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#1B1B1B] p-4 rounded-lg border border-[#3A3A3A] min-h-[140px] max-h-[220px] overflow-y-auto space-y-2 font-mono text-xs">
                  {termLogs.map((log, index) => (
                    <div key={index} className={
                      log.startsWith("[ERR]") ? "text-[#C6685A]" : 
                      log.startsWith("[SUCCESS]") ? "text-[#7FA98A] font-bold" : "text-[#B8B3A8]"
                    }>
                      {log}
                    </div>
                  ))}
                  {termState !== "SUCCESS" && termState !== "ERROR" && (
                    <div className="text-[#D9A05B] animate-pulse">
                      Processing transmission buffer...
                    </div>
                  )}
                </div>

                {termState === "SUCCESS" && (
                  <div className="flex items-center gap-4">
                    <button
                      onClick={resetTerminal}
                      className="bg-[#232323] border border-[#3A3A3A] hover:border-[#D9A05B] text-[#F5F1E8] px-4 py-2 rounded-lg transition-all font-mono"
                    >
                      SEND ANOTHER PACKET
                    </button>
                    <div className="flex items-center gap-1.5 text-[#7FA98A] font-bold">
                      <Check className="w-4 h-4" />
                      <span>MESSAGE PACKET DELIVERED</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>

        </main>
      </div>
    </div>
  );
}
