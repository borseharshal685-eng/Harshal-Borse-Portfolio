import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  User, 
  Sparkles, 
  CheckCircle2, 
  Terminal, 
  Cpu, 
  GraduationCap, 
  Briefcase,
  ShieldCheck,
  Code2,
  Database,
  BarChart3
} from 'lucide-react';

export const About: React.FC = () => {
  const profile = PORTFOLIO_DATA.aboutProfile;

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#111827]/50 backdrop-blur-sm border-b border-sky-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>Profile Telemetry</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Harshal Borse
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Data Analyst turning raw data into KPI reports and actionable business insights.
          </p>
        </div>

        {/* 2-Column Command Center Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Professional Narrative Profile */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-700/80 relative overflow-hidden">
              <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-slate-700/60">
                <Sparkles className="w-5 h-5 text-sky-400" />
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Professional Narrative
                </h3>
              </div>

              <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                <p>
                  I am a <strong className="text-white">Data Analyst</strong> with a Bachelor of Computer Applications (BCA) and internship experience in data cleaning, exploratory data analysis (EDA) and Power BI dashboard development.
                </p>
                <p>
                  As a <strong className="text-sky-400 font-semibold">Data Analytics Intern at Bits And Bytes Services (OPC) Pvt. Ltd. Nashik</strong>, I prepared structured datasets, built interactive Power BI dashboards to track business KPIs, and analyzed data with SQL and Excel to support business performance reviews. Through project work with <strong className="text-sky-400 font-semibold">Snorkel AI</strong>, I also gained experience in <span className="text-indigo-400 font-mono">data annotation</span>, <span className="text-indigo-400 font-mono">RLHF datasets</span> and <span className="text-indigo-400 font-mono">LLM evaluation</span>.
                </p>
                <p>
                  Skilled in <strong className="text-white">Python (Pandas, NumPy), SQL, Microsoft Excel, Power BI and DAX</strong>, I hold a BCA (2023 – 2026) from Vishwalata College of Arts, Commerce &amp; Science, Savitribai Phule Pune University, and am seeking an entry-level Data Analyst or Business Analyst role.
                </p>
              </div>

              {/* Core Competency Highlights */}
              <div className="mt-8 pt-6 border-t border-slate-700/60">
                <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-3">
                  Verified Analytical Focus Areas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-300">
                  {[
                    "Exploratory Data Analysis (EDA) & Data Cleaning",
                    "Data Validation & Transformation",
                    "Interactive Power BI Dashboards & DAX",
                    "SQL & Excel Data Analysis",
                    "KPI Reporting & Business Insights",
                    "Data Annotation, RLHF & LLM Evaluation",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Analyst Profile Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-6 sm:p-7 rounded-2xl border border-sky-500/30 relative overflow-hidden shadow-xl">
              
              {/* Card Header Chrome */}
              <div className="flex items-center justify-between border-b border-slate-700/80 pb-3 mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    ANALYST PROFILE // HB-NODE
                  </span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                  VERIFIED
                </span>
              </div>

              {/* Specification Grid */}
              <div className="space-y-4 font-mono">
                
                {/* ROLE */}
                <div className="p-3.5 rounded-xl bg-[#0B1020]/90 border border-slate-800">
                  <div className="text-[10px] uppercase text-slate-400 tracking-wider mb-1 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-sky-400" />
                    <span>ROLE</span>
                  </div>
                  <div className="text-base font-bold text-white">
                    {profile.role}
                  </div>
                </div>

                {/* FOCUS */}
                <div className="p-3.5 rounded-xl bg-[#0B1020]/90 border border-slate-800">
                  <div className="text-[10px] uppercase text-slate-400 tracking-wider mb-1 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                    <span>FOCUS</span>
                  </div>
                  <div className="text-base font-bold text-sky-400">
                    {profile.focus}
                  </div>
                </div>

                {/* TOOLS */}
                <div className="p-3.5 rounded-xl bg-[#0B1020]/90 border border-slate-800">
                  <div className="text-[10px] uppercase text-slate-400 tracking-wider mb-1 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>TOOLS</span>
                  </div>
                  <div className="text-sm font-bold text-slate-200">
                    {profile.tools}
                  </div>
                </div>

                {/* INTEREST */}
                <div className="p-3.5 rounded-xl bg-[#0B1020]/90 border border-slate-800">
                  <div className="text-[10px] uppercase text-slate-400 tracking-wider mb-1 flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
                    <span>INTEREST</span>
                  </div>
                  <div className="text-sm font-bold text-slate-200">
                    {profile.interest}
                  </div>
                </div>

              </div>

              {/* Truth & Integrity Assurance */}
              <div className="mt-5 p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-2 text-[11px] font-mono text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Strictly grounded in authentic resume records.</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
