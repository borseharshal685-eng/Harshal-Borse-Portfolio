import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  FileDown,
  Eye,
  FileText,
  CheckCircle2,
  Mail,
  Download,
  X,
  MapPin,
  Phone,
  Linkedin,
  Github,
  Briefcase,
  GraduationCap,
  Award,
  FolderGit2,
  Layers,
  UserCheck,
} from 'lucide-react';

export const ResumeSection: React.FC = () => {
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const { personal, summary, skillGroups, experience, projects, education, certifications } = PORTFOLIO_DATA;

  return (
    <section
      id="resume"
      className="py-20 sm:py-24 relative overflow-hidden bg-[#0B1020]/45 backdrop-blur-sm border-b border-sky-500/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top CTA & Download Banner */}
        <div className="max-w-6xl mx-auto glass-card rounded-3xl p-6 sm:p-10 lg:p-12 border border-sky-500/30 relative overflow-hidden shadow-2xl">
          {/* Ambient decorative glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 relative z-10">
            {/* Left Content */}
            <div className="space-y-5 text-center lg:text-left flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium">
                <FileText className="w-3.5 h-3.5" />
                <span>OFFICIAL CURRICULUM VITAE</span>
              </div>

              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                  HARSHAL BORSE — RESUME
                </h2>
                <p className="text-sm sm:text-base font-mono text-sky-400 font-semibold mt-1.5">
                  {personal.roleHeadline}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                {summary}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1">
                {/* [ DOWNLOAD RESUME ] */}
                <a
                  href={personal.resumePdfPath}
                  download="Harshal_Borse_Resume.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 transition-all shadow-lg shadow-sky-500/20 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-sky-400"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>

                {/* [ PREVIEW MODAL ] */}
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-slate-900/90 text-slate-200 border border-slate-700 hover:border-indigo-400 hover:text-white transition-all hover:scale-[1.02]"
                >
                  <Eye className="w-4 h-4 text-indigo-400" />
                  <span>Preview PDF</span>
                </button>

                {/* [ CONTACT ME ] */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-slate-800/80 text-white border border-slate-700 hover:border-sky-400 transition-all hover:scale-[1.02]"
                >
                  <Mail className="w-4 h-4 text-sky-400" />
                  <span>Contact Me</span>
                </a>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-mono text-slate-400 pt-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Harshal_Borse_Resume.pdf • ATS-Friendly PDF • 95 KB • 1 Page</span>
              </div>
            </div>

            {/* Right Document Preview Card */}
            <div
              onClick={() => setShowPreviewModal(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setShowPreviewModal(true);
              }}
              aria-label="Preview Harshal Borse Resume PDF"
              className="w-52 sm:w-60 aspect-[3/4] bg-slate-900/95 rounded-2xl border-2 border-slate-700 p-4 shadow-2xl flex flex-col justify-between group hover:border-sky-400 transition-all shrink-0 cursor-pointer"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">PDF • 95 KB</span>
              </div>

              <div className="space-y-2.5 py-3 text-left">
                <div>
                  <div className="text-xs font-extrabold text-white tracking-wide">HARSHAL BORSE</div>
                  <div className="text-[10px] font-mono text-sky-400">{personal.roleHeadline}</div>
                </div>
                <div className="p-2 rounded-lg bg-[#0B1020] border border-slate-800 space-y-0.5">
                  <div className="text-[9px] font-mono text-emerald-400 font-semibold">Data Analytics Intern</div>
                  <div className="text-[8px] text-slate-400">Bits And Bytes Services • Jun – Dec 2026</div>
                </div>
                <div className="p-2 rounded-lg bg-[#0B1020] border border-slate-800 space-y-0.5">
                  <div className="text-[9px] font-mono text-indigo-400 font-semibold">AI Data Development (Project)</div>
                  <div className="text-[8px] text-slate-400">Snorkel AI • RLHF &amp; LLM Evaluation</div>
                </div>
                <div className="p-2 rounded-lg bg-[#0B1020] border border-slate-800 space-y-0.5">
                  <div className="text-[9px] font-mono text-sky-300 font-semibold">BCA • CGPA: 7.27/10</div>
                  <div className="text-[8px] text-slate-400">Savitribai Phule Pune University</div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-center">
                <span className="text-[10px] font-mono text-sky-400 group-hover:underline">
                  Harshal_Borse_Resume.pdf
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full Responsive Structured Resume Sheet (Single Source of Truth from Uploaded PDF) */}
        <div className="max-w-6xl mx-auto glass-card rounded-3xl p-5 sm:p-8 lg:p-10 border border-slate-700/80 shadow-xl space-y-8">
          {/* Resume Contact & Identity Strip */}
          <div className="pb-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {personal.name.toUpperCase()}
              </h3>
              <p className="text-sm sm:text-base font-mono font-semibold text-sky-400 mt-0.5">
                {personal.roleHeadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{personal.location}</span>
              </span>
              <a
                href={personal.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{personal.phone}</span>
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{personal.email}</span>
              </a>
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors break-all"
              >
                <Linkedin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>{personal.linkedinDisplay}</span>
              </a>
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors break-all"
              >
                <Github className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                <span>{personal.githubDisplay}</span>
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-bold">
              <UserCheck className="w-4 h-4" />
              <span>Professional Summary</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#0B1020]/70 p-4 rounded-2xl border border-slate-800">
              {summary}
            </p>
          </div>

          {/* Responsive 2-Column Resume Grid on Desktop, Stacked on Mobile/Tablet */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Professional Experience & Projects */}
            <div className="lg:col-span-7 space-y-8">
              {/* Professional Experience */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-bold">
                  <Briefcase className="w-4 h-4" />
                  <span>Professional Experience</span>
                </div>

                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div
                      key={exp.id}
                      className="p-4 sm:p-5 rounded-2xl bg-[#0B1020]/80 border border-slate-800 hover:border-sky-500/30 transition-colors space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5">
                        <div>
                          <h4 className="text-base sm:text-lg font-bold text-white">{exp.role}</h4>
                          <p className="text-xs sm:text-sm font-mono text-sky-400">{exp.organization}</p>
                        </div>
                        {exp.duration && (
                          <span className="text-xs font-mono text-slate-300 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 self-start shrink-0">
                            {exp.duration}
                          </span>
                        )}
                      </div>

                      <ul className="space-y-2">
                        {exp.responsibilities.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-bold">
                  <FolderGit2 className="w-4 h-4" />
                  <span>Projects</span>
                </div>

                <div className="space-y-4">
                  {projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-4 sm:p-5 rounded-2xl bg-[#0B1020]/80 border border-slate-800 hover:border-sky-500/30 transition-colors space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <h4 className="text-base sm:text-lg font-bold text-white">{proj.name}</h4>
                        <span className="text-xs font-mono text-indigo-300 px-2.5 py-0.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 self-start sm:self-auto shrink-0">
                          {proj.technologies.join(', ')}
                        </span>
                      </div>

                      <ul className="space-y-2">
                        {(proj.bullets ?? [proj.description, proj.keyOutcome]).map((b, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-1" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Technical Skills, Education, Certifications & Job Simulations */}
            <div className="lg:col-span-5 space-y-8">
              {/* Technical Skills */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-bold">
                  <Layers className="w-4 h-4" />
                  <span>Technical Skills</span>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1020]/80 border border-slate-800 space-y-3.5">
                  {skillGroups.map((group) => (
                    <div key={group.category} className="space-y-1.5 pb-3 last:pb-0 border-b last:border-b-0 border-slate-800/80">
                      <div className="text-xs font-mono font-bold text-white">{group.category}:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.skills.map((s) => (
                          <span
                            key={s.name}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-900 text-slate-200 border border-slate-700/80"
                          >
                            {s.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-bold">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>

                <div className="space-y-3">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-4 rounded-2xl bg-[#0B1020]/80 border border-slate-800 space-y-1.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                        <h4 className="text-sm sm:text-base font-bold text-white">{edu.degree}</h4>
                        <span className="text-xs font-mono text-sky-400 shrink-0">{edu.duration}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{edu.institute}</p>
                      {edu.details && (
                        <p className="text-xs font-mono font-semibold text-emerald-400">{edu.details}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications & Job Simulations */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-bold">
                  <Award className="w-4 h-4" />
                  <span>Certifications &amp; Job Simulations</span>
                </div>

                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="p-4 rounded-2xl bg-[#0B1020]/80 border border-slate-800 space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-white">{cert.title}</h4>
                        <span className="text-[11px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 shrink-0 whitespace-nowrap">
                          {cert.date}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-sky-400">{cert.issuer}</p>
                      {cert.focus && (
                        <p className="text-xs text-slate-400 leading-relaxed pt-0.5">{cert.focus}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Responsive Download Bar */}
          <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-mono text-slate-400 text-center sm:text-left">
              Single source of truth: <span className="text-sky-400">Harshal_Borse_Resume.pdf</span>
            </span>
            <a
              href={personal.resumePdfPath}
              download="Harshal_Borse_Resume.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-sky-500/15 text-sky-400 border border-sky-500/40 hover:bg-sky-400 hover:text-slate-950 transition-all"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Harshal_Borse_Resume.pdf</span>
            </a>
          </div>
        </div>
      </div>

      {/* PDF Modal Viewer */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl h-[85vh] bg-[#111827] rounded-2xl border border-sky-500/30 shadow-2xl flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-700 bg-[#0B1020] gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-5 h-5 text-sky-400 shrink-0" />
                <span className="font-bold text-white text-xs sm:text-sm truncate">
                  Resume Preview — Harshal Borse
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <a
                  href={personal.resumePdfPath}
                  download="Harshal_Borse_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-400 text-slate-950 hover:bg-sky-300 transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>

                <button
                  type="button"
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
                src={`${personal.resumePdfPath}#toolbar=1`}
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
