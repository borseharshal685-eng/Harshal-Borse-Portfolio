import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { VoiceAssistant } from './VoiceAssistant';
import { 
  ArrowRight, 
  FileDown, 
  Mail, 
  Linkedin, 
  Github, 
  Sparkles,
  MapPin,
  CheckCircle2,
  Database,
  BarChart3,
  Cpu,
  FileSpreadsheet
} from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Ambient background glow spots */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Personal Information, Short Intro, Buttons & Voice Assistant */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left relative">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-sky-500/30 text-xs font-mono shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-slate-300">STATUS:</span>
              <span className="text-emerald-400 font-semibold uppercase tracking-wider">
                {PORTFOLIO_DATA.personal.statusBadge}
              </span>
            </div>

            {/* Main Headings */}
            <div className="space-y-2">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs md:text-sm font-mono tracking-widest text-slate-400 uppercase">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{PORTFOLIO_DATA.personal.location}</span>
                <span className="text-slate-600">•</span>
                <span className="text-emerald-400">BCA Computer Applications</span>
              </div>

              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-none">
                HARSHAL BORSE
              </h1>
              
              <div className="text-2xl sm:text-3xl font-mono font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400">
                DATA ANALYST | BUSINESS ANALYST
              </div>
            </div>

            {/* Short Professional Introduction */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              <strong className="text-white font-semibold">Data Analyst</strong> with internship experience in data cleaning, exploratory data analysis (EDA) and Power BI dashboard development. Skilled in <strong className="text-sky-300">Python (Pandas, NumPy), SQL, Microsoft Excel and DAX</strong>, turning raw data into KPI reports and actionable business insights.
            </p>

            {/* Core Skills Chips */}
            <div className="pt-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 block mb-2.5">
                Core Stack
              </span>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {[
                  { name: 'Python', color: 'text-sky-400' },
                  { name: 'SQL', color: 'text-indigo-400' },
                  { name: 'Excel', color: 'text-emerald-400' },
                  { name: 'Power BI', color: 'text-amber-400' },
                  { name: 'DAX', color: 'text-amber-300' },
                  { name: 'Exploratory Data Analysis', color: 'text-cyan-300' },
                ].map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-sky-400/50 text-xs font-mono text-slate-200 transition-all shadow-sm backdrop-blur-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-semibold">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons: Resume, LinkedIn, GitHub, Projects, Contact */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5 pt-2">
              {/* [ RESUME BUTTON ] */}
              <a
                href={PORTFOLIO_DATA.personal.resumePdfPath}
                download="Harshal_Borse_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-sky-400 to-emerald-400 hover:from-sky-300 hover:to-emerald-300 text-slate-950 transition-all shadow-lg shadow-sky-500/20 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <FileDown className="w-4 h-4 text-slate-950" />
                <span>RESUME</span>
              </a>

              {/* [ LINKEDIN BUTTON ] */}
              <a
                href={PORTFOLIO_DATA.personal.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-xs sm:text-sm bg-slate-900 text-slate-200 border border-slate-700 hover:text-white hover:border-sky-400 transition-all hover:scale-[1.02]"
                title={`LinkedIn: ${PORTFOLIO_DATA.personal.linkedinDisplay}`}
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>

              {/* [ GITHUB BUTTON ] */}
              <a
                href={PORTFOLIO_DATA.personal.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-xs sm:text-sm bg-slate-900 text-slate-200 border border-slate-700 hover:text-white hover:border-slate-500 transition-all hover:scale-[1.02]"
                title={`GitHub: ${PORTFOLIO_DATA.personal.githubDisplay}`}
              >
                <Github className="w-4 h-4 text-slate-300" />
                <span>GitHub</span>
              </a>

              {/* [ VIEW PROJECTS ] */}
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl font-medium text-xs sm:text-sm bg-slate-800/80 text-slate-300 border border-slate-700 hover:border-sky-400 hover:text-white transition-all hover:scale-[1.02]"
              >
                <span>Projects</span>
                <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
              </a>

              {/* [ CONTACT HARSHAL ] */}
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl font-medium text-xs sm:text-sm bg-transparent text-slate-300 border border-slate-700 hover:border-emerald-400 hover:text-emerald-300 transition-all hover:scale-[1.02]"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>Contact</span>
              </a>
            </div>

            {/* PROMINENT VOICE-FIRST ASSISTANT ORB & CONTROLLER */}
            <div className="pt-3">
              <VoiceAssistant variant="prominent" />
            </div>

          </div>

          {/* Right Column: Premium Data Analyst Telemetry & Live Operations Console */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Ambient Glowing Aura */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-sky-500/20 via-teal-400/15 to-emerald-500/20 blur-2xl opacity-75 pointer-events-none" />

              {/* Data Telemetry Terminal Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-sky-500/30 bg-slate-900/90 backdrop-blur-xl shadow-2xl p-6 sm:p-7 space-y-5">
                
                {/* Header status bar */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>
                    <span className="text-xs font-mono font-semibold tracking-wider text-slate-300">
                      TELEMETRY // LIVE_NODE
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    PIPELINE ACTIVE
                  </span>
                </div>

                {/* Candidate Overview Card */}
                <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400">ANALYST_ID</span>
                    <span className="text-xs font-mono font-bold text-sky-400">HARSHAL_BORSE</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400">PRIMARY_ROLE</span>
                    <span className="text-xs font-mono font-semibold text-slate-200">Data Analyst | Business Analyst</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400">EXPERIENCE</span>
                    <span className="text-xs font-mono text-emerald-400 font-semibold">NetLeap IT / Snorkel AI</span>
                  </div>
                </div>

                {/* Live Signal Distribution / Waveform Metrics */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>SIGNAL DISTRIBUTION</span>
                    <span className="text-sky-400">100% QUALITY</span>
                  </div>
                  <div className="grid grid-cols-8 gap-1.5 h-10 items-end p-2 rounded-xl bg-slate-950/60 border border-slate-800">
                    {[45, 75, 60, 95, 80, 65, 90, 100].map((height, i) => (
                      <div
                        key={i}
                        className="bg-gradient-to-t from-sky-500 to-emerald-400 rounded-sm w-full transition-all duration-500 hover:brightness-125"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Core Stack Grid */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    Core Tooling Performance
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-sky-400 shrink-0" />
                      <div>
                        <div className="text-slate-200 font-semibold">Python</div>
                        <div className="text-[10px] text-slate-400">Pandas • NumPy</div>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2">
                      <Database className="w-4 h-4 text-indigo-400 shrink-0" />
                      <div>
                        <div className="text-slate-200 font-semibold">SQL</div>
                        <div className="text-[10px] text-slate-400">Querying • Analysis</div>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-slate-200 font-semibold">Excel</div>
                        <div className="text-[10px] text-slate-400">Charts • Dashboards</div>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-amber-400 shrink-0" />
                      <div>
                        <div className="text-slate-200 font-semibold">Power BI</div>
                        <div className="text-[10px] text-slate-400">DAX • Dashboards</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer KPIs */}
                <div className="pt-3 border-t border-slate-800 grid grid-cols-3 gap-2 text-center font-mono">
                  <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                    <div className="text-xs font-bold text-white">BCA</div>
                    <div className="text-[10px] text-slate-500">CGPA 7.27/10</div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                    <div className="text-xs font-bold text-emerald-400">Power BI</div>
                    <div className="text-[10px] text-slate-500">Dashboards</div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                    <div className="text-xs font-bold text-sky-400">Voice-AI</div>
                    <div className="text-[10px] text-slate-500">Enabled</div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
