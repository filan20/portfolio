import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Terminal, Database, Cpu, Globe, 
  MapPin, ExternalLink, FileText, Layers, Lock, 
  Copy, Check, ShieldAlert, Sparkles, BookOpen
} from 'lucide-react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { FloatingCard } from './components/FloatingCard';
import { GravityControls } from './components/GravityControls';
import { portfolioData } from './data/PortfolioData';
import { playClickSound, toggleMute, getMuted } from './utils/sounds';

// Custom SVG Github icon matching Lucide style (removed in Lucide v1+)
const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


export const App = () => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [gravityActive, setGravityActive] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [activeProjectTab, setActiveProjectTab] = useState(0);
  const [copied, setCopied] = useState(false);
  const [anomalyOffsets, setAnomalyOffsets] = useState([
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 }
  ]);
  
  const [layoutKey, setLayoutKey] = useState(0);
  
  // Custom cursor position state
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorHovering, setCursorHovering] = useState(false);

  // Monitor screen size for responsiveness
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Custom cursor tracker
  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  // Sync state with sound utility
  const handleMuteToggle = (mutedState) => {
    setIsMuted(mutedState);
  };

  // Copy Email to Clipboard
  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.contact.email);
    setCopied(true);
    playClickSound();
    setTimeout(() => setCopied(false), 2000);
  };

  // Trigger Anomaly (Scatter Cards)
  const triggerAnomaly = () => {
    // Generate random translations for desktop cards
    const newOffsets = anomalyOffsets.map(() => ({
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 200
    }));
    setAnomalyOffsets(newOffsets);

    // Slowly bring them back to orbit center
    setTimeout(() => {
      setAnomalyOffsets([
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 }
      ]);
    }, 4000);
  };

  // Card Positions for Desktop Layout
  const cardPositions = [
    { top: "6%", left: "4%" },    // Identity
    { top: "45%", left: "4%" },   // Overview
    { top: "10%", left: "33%" },  // Skills
    { top: "44%", left: "33%" },  // Projects (Wider)
    { top: "58%", left: "68%" },  // Contact
    { top: "10%", left: "68%" }   // Gravity Controls
  ];

  return (
    <div 
      ref={containerRef}
      className="relative w-screen h-screen min-h-screen overflow-hidden bg-slate-950 font-sans select-none"
    >
      {/* Scanline overlay for cyber/retro screen effect */}
      <div className="scanlines absolute inset-0 z-20 pointer-events-none"></div>
      
      {/* Background elements */}
      <div className="cyber-grid absolute inset-0 z-0"></div>
      <div className="cyber-mesh absolute inset-0 z-1"></div>
      
      {/* Interactive Canvas Background */}
      <BackgroundCanvas gravityActive={gravityActive} speedMultiplier={speedMultiplier} />

      {/* Cyber Header Logo & Terminal Title */}
      <header className="absolute top-4 left-6 z-30 pointer-events-auto hidden lg:flex items-center gap-3 font-mono">
        <div className="relative flex items-center justify-center w-8 h-8 rounded border border-brand-cyan/40 bg-slate-900/80">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-ping absolute"></div>
          <Lock className="w-4 h-4 text-brand-cyan relative z-10" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-sm font-bold text-slate-100 tracking-wider">FILAN FIRMANSYAH</span>
          <span className="text-[10px] text-brand-cyan/70 font-mono tracking-widest uppercase">Portfolio</span>
        </div>
      </header>

      {/* Mobile Title Header */}
      <header className="block lg:hidden w-full p-6 text-center border-b border-slate-800 bg-slate-950/80 backdrop-blur-md relative z-30">
        <div className="flex justify-center items-center gap-2 mb-1">
          <Lock className="w-5 h-5 text-brand-cyan" />
          <h1 className="text-lg font-mono font-bold text-slate-100 uppercase tracking-widest">
            {portfolioData.profile.name}
          </h1>
        </div>
        <p className="text-xs text-brand-cyan tracking-wider font-mono uppercase">{portfolioData.profile.title}</p>
      </header>

      {/* Main Container */}
      {isMobile ? (
        // Mobile Viewport Scrollable Grid
        <main className="w-full h-[calc(100vh-80px)] overflow-y-auto p-4 flex flex-col gap-6 pb-20 relative z-10">
          {/* Identity Info Card */}
          <div className="glass-panel rounded-lg overflow-hidden border border-slate-700/50 p-5 flex flex-col gap-4">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-3">
              <div className="w-12 h-12 rounded border border-brand-cyan bg-brand-cyan/10 flex items-center justify-center font-mono text-lg font-bold text-brand-cyan">
                FF
              </div>
              <div className="text-left">
                <h2 className="text-lg font-bold text-slate-100 leading-tight">{portfolioData.profile.name}</h2>
                <p className="text-xs text-slate-400 font-mono mt-0.5">{portfolioData.profile.institution}</p>
              </div>
            </div>
            
            <p className="text-sm text-slate-300 leading-relaxed text-left">
              {portfolioData.profile.summary}
            </p>

            <div className="grid grid-cols-2 gap-2 mt-2">
              {portfolioData.profile.quickStats.map((stat, idx) => (
                <div key={idx} className="bg-slate-900/60 p-2.5 rounded border border-slate-800 text-left font-mono">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">{stat.label}</div>
                  <div className="text-xs font-semibold text-brand-cyan mt-0.5">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Overview Card */}
          <div className="glass-panel rounded-lg overflow-hidden border border-slate-700/50 p-5 flex flex-col gap-4">
            <h3 className="text-sm font-mono text-brand-amber font-semibold border-b border-slate-800 pb-2 text-left uppercase tracking-wider">
              Academic & Professional Focus
            </h3>
            <div className="flex flex-col gap-3 text-sm text-left">
              <div className="flex gap-2">
                <div className="mt-1.5"><span className="cyber-bullet bg-brand-amber shadow-[0_0_8px_#f59e0b]"></span></div>
                <div>
                  <strong className="text-slate-200">Server Infrastructure Management</strong>
                  <p className="text-slate-400 text-xs mt-0.5">Ubuntu systems, server hardening, scalable services virtualization, and Entra ID authentication systems.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="mt-1.5"><span className="cyber-bullet bg-brand-amber shadow-[0_0_8px_#f59e0b]"></span></div>
                <div>
                  <strong className="text-slate-200">Database Architecture</strong>
                  <p className="text-slate-400 text-xs mt-0.5">High-availability MySQL infrastructure design, query execution optimization, and data security policies.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="mt-1.5"><span className="cyber-bullet bg-brand-amber shadow-[0_0_8px_#f59e0b]"></span></div>
                <div>
                  <strong className="text-slate-200">Cyber Security & Ethics</strong>
                  <p className="text-slate-400 text-xs mt-0.5">Ethical hacking protocols, network vulnerabilities assessment, and organizational data protection.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="mt-1.5"><span className="cyber-bullet bg-brand-amber shadow-[0_0_8px_#f59e0b]"></span></div>
                <div>
                  <strong className="text-slate-200">Sustainable SDLC (SDGs)</strong>
                  <p className="text-slate-400 text-xs mt-0.5">Integrating environmental, social, and economic sustainability dimensions into design patterns of software engineering.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Skills Card */}
          <div className="glass-panel rounded-lg overflow-hidden border border-slate-700/50 p-5 flex flex-col gap-4">
            <h3 className="text-sm font-mono text-brand-cyan font-semibold border-b border-slate-800 pb-2 text-left uppercase tracking-wider">
              Core Technical Skills
            </h3>
            <div className="flex flex-wrap gap-2 justify-start">
              {portfolioData.skills.map((skill, idx) => (
                <div 
                  key={idx} 
                  className="px-3 py-1.5 rounded bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse"></span>
                  {skill.name}
                </div>
              ))}
            </div>
          </div>

          {/* Selected Projects Card */}
          <div className="glass-panel rounded-lg overflow-hidden border border-slate-700/50 p-5 flex flex-col gap-4">
            <h3 className="text-sm font-mono text-brand-amber font-semibold border-b border-slate-800 pb-2 text-left uppercase tracking-wider">
              Selected Work & Research
            </h3>
            
            {/* Mobile Tab Selector */}
            <div className="flex gap-1 border-b border-slate-800 pb-2 mb-2 overflow-x-auto">
              {portfolioData.projects.map((proj, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveProjectTab(idx);
                    playClickSound();
                  }}
                  className={`px-3 py-1 text-xs font-mono rounded whitespace-nowrap cursor-pointer transition-colors ${
                    activeProjectTab === idx 
                      ? "bg-brand-amber/10 border border-brand-amber/40 text-brand-amber font-semibold" 
                      : "text-slate-500 border border-transparent hover:text-slate-300"
                  }`}
                >
                  {idx === 0 ? "Matriks" : idx === 1 ? "Satu Data" : "SDLC Paper"}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 text-left">
              <h4 className="text-md font-bold text-slate-100">{portfolioData.projects[activeProjectTab].title}</h4>
              <p className="text-xs text-brand-amber font-mono font-medium -mt-1">{portfolioData.projects[activeProjectTab].subtitle}</p>
              
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded border border-slate-900">
                {portfolioData.projects[activeProjectTab].description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-1">
                {portfolioData.projects[activeProjectTab].tech.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-slate-400 border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-2 flex flex-col gap-1.5">
                {portfolioData.projects[activeProjectTab].highlights.map((hl, idx) => (
                  <div key={idx} className="flex gap-2 text-xs text-slate-400">
                    <span className="text-brand-amber mt-0.5">•</span>
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Card */}
          <div className="glass-panel rounded-lg overflow-hidden border border-slate-700/50 p-5 flex flex-col gap-4">
            <h3 className="text-sm font-mono text-brand-cyan font-semibold border-b border-slate-800 pb-2 text-left uppercase tracking-wider">
              Security Operations Center Link
            </h3>
            <div className="flex flex-col gap-3 text-left font-mono text-xs">
              <div className="flex items-center justify-between p-2.5 rounded bg-slate-900/60 border border-slate-800">
                <span className="text-slate-500">EMAIL:</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-200">{portfolioData.contact.email}</span>
                  <button 
                    onClick={copyEmail} 
                    className="p-1 rounded bg-slate-800 border border-slate-700 text-brand-cyan hover:bg-slate-700 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <a 
                href={portfolioData.contact.githubUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded bg-slate-900/60 border border-slate-800 hover:border-brand-cyan hover:text-brand-cyan transition-colors cursor-pointer"
              >
                <span className="text-slate-500">GITHUB:</span>
                <span className="text-slate-200 flex items-center gap-1.5">
                  @{portfolioData.contact.githubUsername}
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>

              <div className="flex items-center justify-between p-2.5 rounded bg-slate-900/60 border border-slate-800">
                <span className="text-slate-500">LOC:</span>
                <span className="text-slate-200 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-brand-cyan" />
                  Jakarta, ID
                </span>
              </div>
            </div>
          </div>

          {/* System Control Settings for mobile */}
          <div className="glass-panel rounded-lg overflow-hidden border border-slate-700/50 p-5 flex flex-col gap-4">
            <h3 className="text-sm font-mono text-brand-cyan font-semibold border-b border-slate-800 pb-2 text-left uppercase tracking-wider">
              Control Panel Console
            </h3>
            <GravityControls 
              gravityActive={gravityActive} 
              setGravityActive={setGravityActive} 
              speedMultiplier={speedMultiplier} 
              setSpeedMultiplier={setSpeedMultiplier}
              isMuted={isMuted}
              setIsMuted={handleMuteToggle}
              onRecalibrate={() => setLayoutKey(prev => prev + 1)}
              isMobile={true}
            />
          </div>
        </main>
      ) : (
        // Desktop Viewport Floating Cards Workspace
        <main className="w-full h-full relative z-10 p-6 pt-20 flex justify-center items-center font-sans">
          <div className="relative w-[1200px] h-[670px] pointer-events-none">
            
            {/* Card 1: Identity Card */}
            <FloatingCard
              key={`${layoutKey}-0`}
              title="SECURE_ID.DAT"
              badge={null}
              zIndex={30}
              accent="cyan"
              containerRef={containerRef}
              isMobile={false}
              gravityActive={gravityActive}
              speedMultiplier={speedMultiplier}
              style={{
                top: "30px",
                left: "20px",
                width: "340px",
                pointerEvents: "auto",
                transform: `translate(${anomalyOffsets[0].x}px, ${anomalyOffsets[0].y}px)`,
                transition: 'transform 0.5s ease-out'
              }}
            >
              <div className="w-full flex flex-col gap-4">
                <div className="flex items-center gap-3.5 border-b border-slate-800/80 pb-3">
                  <div className="relative flex items-center justify-center w-12 h-12 rounded border border-brand-cyan/60 bg-brand-cyan/5 font-mono text-lg font-bold text-brand-cyan select-none">
                    FF
                    <div className="absolute inset-0 rounded border border-dashed border-brand-cyan/20 animate-spin" style={{ animationDuration: '8s' }}></div>
                  </div>
                  <div className="text-left">
                    <h2 className="text-md font-extrabold text-slate-100 leading-tight uppercase tracking-wider">
                      {portfolioData.profile.name}
                    </h2>
                    <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest mt-0.5">
                      {portfolioData.profile.institution}
                    </p>
                  </div>
                </div>

                <div className="text-left font-mono text-[11px] text-slate-400 bg-slate-955/40 p-2.5 rounded border border-slate-900 font-medium">
                  <span className="text-brand-cyan">SECURE_SHELL$</span> whoami
                  <p className="text-slate-300 font-sans text-xs mt-1.5 leading-relaxed font-normal">
                    {portfolioData.profile.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-left">
                  {portfolioData.profile.quickStats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-900/60 p-2 rounded border border-slate-850 font-mono text-center">
                      <div className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold">{stat.label}</div>
                      <div className="text-[11px] font-bold text-brand-cyan/90 mt-0.5 truncate">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FloatingCard>

            {/* Card 2: Overview Card */}
            <FloatingCard
              key={`${layoutKey}-1`}
              title="CORE_OBJECTIVES.LOG"
              badge="INTEGRITY"
              accent="amber"
              containerRef={containerRef}
              isMobile={false}
              gravityActive={gravityActive}
              speedMultiplier={speedMultiplier}
              style={{
                top: "390px",
                left: "20px",
                width: "340px",
                pointerEvents: "auto",
                transform: `translate(${anomalyOffsets[1].x}px, ${anomalyOffsets[1].y}px)`,
                transition: 'transform 0.5s ease-out'
              }}
            >
              <div className="w-full flex flex-col gap-3 text-left text-xs">
                <div className="flex gap-2.5 items-start">
                  <div className="mt-1"><span className="cyber-bullet bg-brand-amber shadow-[0_0_8px_#f59e0b]"></span></div>
                  <div>
                    <h4 className="font-semibold text-slate-200 uppercase tracking-wider">Infrastructure Management</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">Designing server topologies and securing active directory SSO protocols university-wide.</p>
                  </div>
                </div>
                <div className="flex gap-2.5 items-start">
                  <div className="mt-1"><span className="cyber-bullet bg-brand-amber shadow-[0_0_8px_#f59e0b]"></span></div>
                  <div>
                    <h4 className="font-semibold text-slate-200 uppercase tracking-wider">Database Design</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">Structuring transactional databases to handle highly concurrent academic record operations.</p>
                  </div>
                </div>
                <div className="flex gap-2.5 items-start">
                  <div className="mt-1"><span className="cyber-bullet bg-brand-amber shadow-[0_0_8px_#f59e0b]"></span></div>
                  <div>
                    <h4 className="font-semibold text-slate-200 uppercase tracking-wider">Cybersecurity Protocol</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">Conducting defensive vulnerability scans, firewalls auditing, and penetration tests.</p>
                  </div>
                </div>
                <div className="flex gap-2.5 items-start">
                  <div className="mt-1"><span className="cyber-bullet bg-brand-amber shadow-[0_0_8px_#f59e0b]"></span></div>
                  <div>
                    <h4 className="font-semibold text-slate-200 uppercase tracking-wider">Sustainable SDLC</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">Embedding green computing parameters and SDGs principles directly into agile design phases.</p>
                  </div>
                </div>
              </div>
            </FloatingCard>

            {/* Card 3: Skills Card */}
            <FloatingCard
              key={`${layoutKey}-2`}
              title="SYSTEM_LIBRARIES.SO"
              badge="LIBRARIES"
              accent="cyan"
              containerRef={containerRef}
              isMobile={false}
              gravityActive={gravityActive}
              speedMultiplier={speedMultiplier}
              style={{
                top: "30px",
                left: "380px",
                width: "440px",
                pointerEvents: "auto",
                transform: `translate(${anomalyOffsets[2].x}px, ${anomalyOffsets[2].y}px)`,
                transition: 'transform 0.5s ease-out'
              }}
            >
              <div className="w-full flex flex-col gap-3">
                <p className="text-left font-mono text-[10px] text-slate-500 uppercase tracking-wider mb-1">
                  Active Environment Modules
                </p>
                
                <div className="flex flex-wrap gap-2 justify-start">
                  {portfolioData.skills.map((skill, idx) => (
                    <div 
                      key={idx} 
                      onMouseEnter={() => playClickSound()}
                      className="px-2.5 py-1.5 rounded bg-slate-900/80 border border-slate-800 text-[11px] font-mono text-slate-300 hover:border-brand-cyan/40 hover:text-brand-cyan hover:shadow-[0_0_8px_rgba(0,212,255,0.1)] transition-all flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></span>
                      {skill.name}
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-800/80 my-1"></div>
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 uppercase">
                  <span>COMPILER STATUS: READY</span>
                  <span className="text-brand-cyan animate-pulse">● SECURED PORTFOLIO</span>
                </div>
              </div>
            </FloatingCard>

            {/* Card 4: Selected Projects Card */}
            <FloatingCard
              key={`${layoutKey}-3`}
              title="ACTIVE_DEPLOYMENTS.EXE"
              badge="PROJECTS"
              accent="amber"
              containerRef={containerRef}
              isMobile={false}
              gravityActive={gravityActive}
              speedMultiplier={speedMultiplier}
              style={{
                top: "290px",
                left: "380px",
                width: "440px",
                pointerEvents: "auto",
                transform: `translate(${anomalyOffsets[3].x}px, ${anomalyOffsets[3].y}px)`,
                transition: 'transform 0.5s ease-out'
              }}
            >
              <div className="w-full flex flex-col gap-4">
                {/* Tab Selector Header */}
                <div className="flex border-b border-slate-800/80">
                  {portfolioData.projects.map((proj, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveProjectTab(idx);
                        playClickSound();
                      }}
                      className={`flex-1 py-1.5 font-mono text-xs text-center border-b-2 cursor-pointer transition-all ${
                        activeProjectTab === idx 
                          ? "border-brand-amber text-brand-amber font-semibold bg-brand-amber/5" 
                          : "border-transparent text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {idx === 0 ? "Competency Matrix" : idx === 1 ? "ITPLN SSO" : "SDLC Sustainability"}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="flex flex-col gap-3 text-left">
                  <div>
                    <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wide">
                      {portfolioData.projects[activeProjectTab].title}
                    </h4>
                    <p className="text-[10px] font-mono text-brand-amber/80 font-medium uppercase tracking-wider mt-0.5">
                      {portfolioData.projects[activeProjectTab].subtitle}
                    </p>
                  </div>

                  <p className="text-[11.5px] text-slate-355 leading-relaxed bg-slate-950/40 p-3 rounded border border-slate-900 font-sans">
                    {portfolioData.projects[activeProjectTab].description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {portfolioData.projects[activeProjectTab].tech.map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-850 font-mono text-[9px] text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bullet details */}
                  <div className="flex flex-col gap-1.5 mt-1 font-mono text-[11px] text-slate-400">
                    {portfolioData.projects[activeProjectTab].highlights.map((hl, idx) => (
                      <div key={idx} className="flex gap-2">
                        <span className="text-brand-amber font-bold">•</span>
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FloatingCard>

            {/* Card 6: Gravity Control Card */}
            <FloatingCard
              key={`${layoutKey}-5`}
              title="CONTROL_CONSOLE.SYS"
              badge="CONSOLE"
              accent="cyan"
              containerRef={containerRef}
              isMobile={false}
              gravityActive={gravityActive}
              speedMultiplier={speedMultiplier}
              style={{
                top: "30px",
                left: "840px",
                width: "340px",
                pointerEvents: "auto",
                transform: `translate(${anomalyOffsets[5].x}px, ${anomalyOffsets[5].y}px)`,
                transition: 'transform 0.5s ease-out'
              }}
            >
              <div className="w-full">
                <GravityControls 
                  gravityActive={gravityActive} 
                  setGravityActive={setGravityActive} 
                  speedMultiplier={speedMultiplier} 
                  setSpeedMultiplier={setSpeedMultiplier}
                  isMuted={isMuted}
                  setIsMuted={handleMuteToggle}
                  onScatter={triggerAnomaly}
                  onRecalibrate={() => setLayoutKey(prev => prev + 1)}
                  isMobile={false}
                />
              </div>
            </FloatingCard>

            {/* Card 5: Connect Card */}
            <FloatingCard
              key={`${layoutKey}-4`}
              title="NETWORK_SOCKET.SH"
              badge="SOCKET"
              accent="cyan"
              containerRef={containerRef}
              isMobile={false}
              gravityActive={gravityActive}
              speedMultiplier={speedMultiplier}
              style={{
                top: "340px",
                left: "840px",
                width: "340px",
                pointerEvents: "auto",
                transform: `translate(${anomalyOffsets[4].x}px, ${anomalyOffsets[4].y}px)`,
                transition: 'transform 0.5s ease-out'
              }}
            >
              <div className="w-full flex flex-col gap-3.5">
                <div className="flex flex-col gap-2 text-left font-mono text-[11px]">
                  {/* Email Section */}
                  <div className="flex items-center justify-between p-2.5 rounded bg-slate-955/40 border border-slate-900">
                    <span className="text-slate-500">SOCKET.EMAIL:</span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-200 font-medium select-text">{portfolioData.contact.email}</span>
                      <button 
                        onClick={copyEmail}
                        title="Copy to clipboard"
                        className="p-1 rounded bg-slate-900 border border-slate-850 text-brand-cyan hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        {copied ? <Check className="w-3 h-3 text-green-400 animate-scale" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>

                  {/* GitHub Link */}
                  <a 
                    href={portfolioData.contact.githubUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    onMouseEnter={() => playClickSound()}
                    className="flex items-center justify-between p-2.5 rounded bg-slate-950/40 border border-slate-900 hover:border-brand-cyan/40 hover:text-brand-cyan transition-colors cursor-pointer"
                  >
                    <span className="text-slate-500">SOCKET.GITHUB:</span>
                    <span className="text-slate-200 flex items-center gap-1">
                      @{portfolioData.contact.githubUsername}
                      <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                    </span>
                  </a>

                  {/* Location */}
                  <div className="flex items-center justify-between p-2.5 rounded bg-slate-950/40 border border-slate-900">
                    <span className="text-slate-500">SOCKET.HOST:</span>
                    <span className="text-slate-200 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-cyan" />
                      Jakarta, Indonesia
                    </span>
                  </div>
                </div>

                {/* Status display at the bottom */}
                <div className="border-t border-slate-850 pt-2 font-mono text-[9px] text-slate-500 flex justify-between items-center">
                  <span>PORT 443 OPEN</span>
                  <span className="text-green-500">SESSION ESTABLISHED</span>
                </div>
              </div>
            </FloatingCard>
            
          </div>
        </main>
      )}

      {/* Cyber Grid Coordinates / Ambient HUD Overlay */}
      <footer className="absolute bottom-4 left-6 z-30 font-mono text-[10px] text-slate-500 hidden lg:flex flex-col text-left select-none">
        <span>WORK ENVR: DEVELOPMENT NODE 42-A</span>
        <span>LATENCY: 12ms | PACKETLOSS: 0.0%</span>
      </footer>

      {/* Custom Crosshair Cursor */}
      {!isMobile && (
        <div 
          className="fixed pointer-events-none z-50 mix-blend-difference hidden md:block"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          {/* Inner ring */}
          <div className="w-4 h-4 rounded-full border border-brand-cyan/80 flex items-center justify-center">
            {/* Center dot */}
            <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></div>
          </div>
          {/* Crosshair markers */}
          <div className="absolute top-1/2 left-1/2 w-8 h-[1px] bg-brand-cyan/30 -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute top-1/2 left-1/2 w-[1px] h-8 bg-brand-cyan/30 -translate-x-1/2 -translate-y-1/2"></div>
        </div>
      )}

      {/* Global CSS configuration and overlay logs */}
      <div className="absolute bottom-4 right-6 z-30 font-mono text-[10px] text-slate-500 text-right hidden lg:block select-none">
        <span>© {new Date().getFullYear()} FILAN FIRMANSYAH</span>
        <br />
        <span className="text-brand-cyan/60 uppercase">COMPUTE CORE: ONLINE</span>
      </div>
    </div>
  );
};
export default App;
