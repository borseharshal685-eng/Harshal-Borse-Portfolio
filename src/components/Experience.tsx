import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  Terminal, 
  Cpu, 
  Sparkles,
  GitBranch,
  Layers
} from 'lucide-react';

export const Experience: React.FC = () => {
  const experiences = PORTFOLIO_DATA.experience;

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#111827]/50 backdrop-blur-sm border-b border-sky-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Employment Timeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Verified internship experience in business data analytics and project experience in AI data development.
          </p>
        </div>

        {/* Command Center Timeline */}
        <div className="max-w-4xl mx-auto space-y-12">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="relative pl-6 sm:pl-10 border-l-2 border-sky-500/30 group"
            >
              {/* Timeline Node Point (● ROLE) */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#0B1020] border-2 border-sky-400 flex items-center justify-center group-hover:scale-125 transition-transform duration-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>

              {/* Main Timeline Card Container */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-700/80 hover:border-sky-500/40 relative overflow-hidden shadow-xl transition-all">
                
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-700/60">
                  <div className="space-y-1.5">
                    
                    {/* Role Title */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-sky-500/15 text-sky-400 border border-sky-500/30">
                        {exp.type}
                      </span>
                      {exp.location && (
                        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-sky-400" />
                          {exp.location}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-sky-400 transition-colors">
                      {exp.role}
                    </h3>

                    {/* Company / Organization */}
                    <div className="flex items-center gap-2 text-base font-semibold text-slate-300">
                      <Building2 className="w-4 h-4 text-indigo-400" />
                      <span>{exp.organization}</span>
                    </div>
                  </div>

                  {/* Date Badge */}
                  {exp.duration && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 shrink-0 self-start">
                      <Calendar className="w-3.5 h-3.5 text-sky-400" />
                      <span>{exp.duration}</span>
                    </div>
                  )}
                </div>

                {/* Structured Timeline Branches */}
                <div className="pt-6 space-y-5">
                  <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 flex items-center gap-1.5">
                    <GitBranch className="w-3.5 h-3.5 text-sky-400" />
                    <span>Responsibilities & Deliverables</span>
                  </h4>

                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="pt-3 space-y-2">
                      <h5 className="text-[11px] uppercase font-mono tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Tools &amp; Technologies</span>
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-sky-500/10 text-sky-300 border border-sky-500/25"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Key Work / Milestone Badges */}
                <div className="mt-8 pt-6 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {exp.keyHighlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 text-slate-300 border border-slate-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Verified Authenticity</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
