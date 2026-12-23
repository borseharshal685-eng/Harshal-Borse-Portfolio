import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  BookOpen, 
  CheckCircle2, 
  School,
  ShieldCheck
} from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#111827]/50 backdrop-blur-sm border-b border-sky-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Certifications
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Academic qualifications, certifications and job simulations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Academic Degrees */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 mb-2">
              <BookOpen className="w-5 h-5 text-sky-400" />
              <h3 className="text-xl font-bold text-white">Degree Qualifications</h3>
            </div>

            <div className="space-y-6">
              {PORTFOLIO_DATA.education.map((item) => (
                <div
                  key={item.id}
                  className="glass-card p-6 rounded-2xl border border-slate-700/80 hover:border-sky-500/40 transition-all relative overflow-hidden group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 border-b border-slate-700/60">
                    <div>
                      <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-sky-500/15 text-sky-400 border border-sky-500/30">
                        {item.field}
                      </span>
                      <h4 className="text-lg font-bold text-white mt-2 group-hover:text-sky-400 transition-colors">
                        {item.degree}
                      </h4>
                      <p className="text-sm font-medium text-slate-300 flex items-center gap-1.5 mt-1">
                        <School className="w-4 h-4 text-indigo-400" />
                        <span>{item.institute}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 shrink-0 self-start">
                      <Calendar className="w-3.5 h-3.5 text-sky-400" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  {item.details && (
                    <p className="pt-4 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Verified Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 mb-2">
              <Award className="w-5 h-5 text-indigo-400" />
              <h3 className="text-xl font-bold text-white">Certifications &amp; Job Simulations</h3>
            </div>

            <div className="space-y-4">
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="glass-card p-6 rounded-2xl border border-slate-700/80 hover:border-indigo-500/40 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="p-2.5 rounded-xl bg-indigo-500/15 text-indigo-400 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-base font-bold text-white">{cert.title}</h4>
                        <span className="text-[11px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 shrink-0 whitespace-nowrap">
                          {cert.date}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-sky-400 mt-1">
                        {cert.issuer}
                      </p>
                      {cert.focus && (
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                          {cert.focus}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Recruiter Assurance Card */}
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 space-y-2">
                <div className="flex items-center gap-1.5 font-semibold text-slate-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Resume Truth Assurance</span>
                </div>
                <p className="leading-relaxed">
                  All education, certifications and job simulations listed here are taken directly from Harshal Borse's latest resume.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
