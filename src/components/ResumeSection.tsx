import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  FileDown, 
  Eye, 
  FileText, 
  CheckCircle2, 
  Mail, 
  ShieldCheck, 
  Download,
  X 
} from 'lucide-react';

export const ResumeSection: React.FC = () => {
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-[#0B1020]/45 backdrop-blur-sm border-b border-sky-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Card */}
        <div className="max-w-5xl mx-auto glass-card rounded-3xl p-8 sm:p-12 border border-sky-500/30 relative overflow-hidden shadow-2xl">
          
          {/* Ambient decorative glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            
            {/* Left Content */}
            <div className="space-y-5 text-center lg:text-left flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 text-sky-400 text-xs font-mono font-medium">
                <FileText className="w-3.5 h-3.5" />
                <span>OFFICIAL CURRICULUM VITAE</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                HARSHAL BORSE — RESUME
              </h2>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                Latest resume detailing my Data Analytics internship at NetLeap IT Solutions, AI data development project with Snorkel AI, Power BI and full-stack projects, BCA degree, and certifications &amp; job simulations.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                {/* [ DOWNLOAD RESUME ] */}
                <a
                  href={PORTFOLIO_DATA.personal.resumePdfPath}
                  download="Harshal_Borse_Resume.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 transition-all shadow-lg shadow-sky-500/20 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-sky-400"
                >
                  <Download className="w-4 h-4" />
                  <span>DOWNLOAD RESUME</span>
                </a>

                {/* [ CONTACT ME ] */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-slate-800 text-white border border-slate-700 hover:border-sky-400 transition-all hover:scale-[1.02]"
                >
                  <Mail className="w-4 h-4 text-sky-400" />
                  <span>CONTACT ME</span>
                </a>

                {/* [ PREVIEW MODAL ] */}
                <button
                  onClick={() => setShowPreviewModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-xs font-mono text-slate-300 hover:text-white transition-colors"
                >
                  <Eye className="w-4 h-4 text-indigo-400" />
                  <span>Preview In Browser</span>
                </button>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-mono text-slate-400 pt-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Standard PDF Format • 825 KB • Verified Credentials</span>
              </div>
            </div>

            {/* Right Preview Graphic */}
            <div className="w-48 sm:w-56 aspect-[3/4] bg-slate-900 rounded-2xl border-2 border-slate-700 p-4 shadow-2xl flex flex-col justify-between group hover:border-sky-400 transition-colors shrink-0">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">PDF • 825 KB</span>
              </div>

              <div className="space-y-2 py-4">
                <div className="h-3 w-3/4 bg-slate-700 rounded" />
                <div className="h-2 w-full bg-slate-800 rounded" />
                <div className="h-2 w-5/6 bg-slate-800 rounded" />
                <div className="h-2 w-4/6 bg-slate-800 rounded" />
                <div className="h-10 w-full bg-[#0B1020] rounded border border-slate-800 p-2 flex flex-col justify-center">
                  <span className="text-[9px] font-mono text-emerald-400 font-semibold">Data Analytics Intern</span>
                  <span className="text-[8px] text-slate-400">NetLeap IT Solutions</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-center">
                <span className="text-[10px] font-mono text-sky-400">Harshal_Borse_Resume.pdf</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* PDF Modal Viewer */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl h-[85vh] bg-[#111827] rounded-2xl border border-sky-500/30 shadow-2xl flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-[#0B1020]">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-sky-400" />
                <span className="font-bold text-white text-sm">Resume Preview — Harshal Borse</span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PORTFOLIO_DATA.personal.resumePdfPath}
                  download="Harshal_Borse_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-400 text-slate-950 hover:bg-sky-300 transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>

                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embed Resume PDF */}
            <div className="flex-1 w-full bg-slate-900">
              <iframe
                src={`${PORTFOLIO_DATA.personal.resumePdfPath}#toolbar=1`}
                title="Harshal Borse Resume"
                className="w-full h-full border-none"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
