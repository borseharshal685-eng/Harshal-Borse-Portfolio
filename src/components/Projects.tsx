import React, { useState } from 'react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Database, 
  BarChart3, 
  Cpu, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  X,
  Layers,
  Activity,
  FileText,
  Workflow
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const projects = PORTFOLIO_DATA.projects;

  // Render a futuristic SVG/canvas graphic for each project card banner
  const renderProjectVisual = (projectId: string) => {
    switch (projectId) {
      case 'sevasetu':
        return (
          <div className="w-full h-44 bg-gradient-to-br from-slate-900 via-sky-950/40 to-[#0B1020] rounded-xl p-4 flex flex-col justify-between border border-slate-700/60 relative overflow-hidden group-hover:border-sky-400/50 transition-colors">
            <div className="flex items-center justify-between text-[11px] font-mono text-sky-400">
              <span className="flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" />
                RELATIONAL_SCHEMA // SEVASETU
              </span>
              <span className="text-emerald-400">ACCESS: ROLE_BASED</span>
            </div>
            
            {/* Visual SQL relational table simulation */}
            <div className="grid grid-cols-3 gap-2 my-auto">
              <div className="p-2 rounded bg-slate-900/90 border border-slate-700 text-[9px] font-mono text-slate-300">
                <div className="font-bold text-sky-300 border-b border-slate-800 pb-1 mb-1">donations</div>
                <div>id: PK</div>
                <div>amount: numeric</div>
                <div>ngo_id: FK</div>
              </div>
              <div className="p-2 rounded bg-slate-900/90 border border-slate-700 text-[9px] font-mono text-slate-300">
                <div className="font-bold text-emerald-300 border-b border-slate-800 pb-1 mb-1">volunteers</div>
                <div>id: PK</div>
                <div>name: text</div>
                <div>role: text</div>
              </div>
              <div className="p-2 rounded bg-slate-900/90 border border-slate-700 text-[9px] font-mono text-slate-300">
                <div className="font-bold text-indigo-300 border-b border-slate-800 pb-1 mb-1">beneficiaries</div>
                <div>id: PK</div>
                <div>ngo_id: FK</div>
                <div>status: text</div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>SQL Data Layer</span>
              <span className="text-sky-300">Fund-Utilization Dashboard</span>
            </div>
          </div>
        );

      case 'hr-attrition-dashboard':
        return (
          <div className="w-full h-44 bg-gradient-to-br from-slate-900 via-emerald-950/40 to-[#0B1020] rounded-xl p-4 flex flex-col justify-between border border-slate-700/60 relative overflow-hidden group-hover:border-emerald-400/50 transition-colors">
            <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400">
              <span className="flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5" />
                HR_ANALYTICS // ATTRITION
              </span>
              <span className="text-sky-400">POWER BI • DAX</span>
            </div>

            {/* Simulated BI Sparkline Chart */}
            <div className="my-auto flex items-end justify-between gap-1.5 h-16 pt-2">
              {[35, 45, 60, 52, 70, 65, 80, 75, 92, 88, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-emerald-500/20 to-emerald-400 rounded-t transition-all hover:brightness-125"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>IBM HR Dataset</span>
              <span className="text-emerald-300">1,470 Employees</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-44 bg-gradient-to-br from-slate-900 via-sky-950/40 to-[#0B1020] rounded-xl p-4 flex flex-col justify-between border border-slate-700/60 relative overflow-hidden group-hover:border-sky-400/50 transition-colors">
            <div className="flex items-center justify-between text-[11px] font-mono text-sky-400">
              <span className="flex items-center gap-1.5">
                <Workflow className="w-3.5 h-3.5" />
                AUTOMATED_EDA // PYTHON_PIPELINE
              </span>
              <span className="text-emerald-400">NUMPY & PANDAS</span>
            </div>

            {/* Simulated statistical distribution curve */}
            <div className="my-auto py-2 text-center font-mono text-xs text-slate-300">
              <div className="text-[10px] text-slate-400">NORMALIZED DISTRIBUTION & OUTLIERS</div>
              <div className="flex items-center justify-center gap-1 mt-2">
                <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 text-[10px]">IQR Analysis</span>
                <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 text-[10px]">Skewness</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 text-[10px]">Correlation Heatmaps</span>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>Automated EDA Suite</span>
              <span className="text-sky-300">Matplotlib Reports</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#0B1020]/45 backdrop-blur-sm border-b border-sky-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Dashboards & Data Platforms
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Projects featuring Power BI HR analytics dashboards and a full-stack NGO donation platform.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-700/80 hover:border-sky-500/50 flex flex-col justify-between transition-all duration-300 shadow-xl group hover:-translate-y-1"
            >
              <div>
                
                {/* Visual Preview Graphic */}
                <div className="mb-5 overflow-hidden rounded-xl">
                  {renderProjectVisual(project.id)}
                </div>

                {/* Header Badge & Category */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded bg-sky-500/15 text-sky-400 border border-sky-500/30">
                    {project.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-400 truncate">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
                  {project.name}
                </h3>

                {/* Structured Professional Data Analyst Breakdown */}
                <div className="space-y-3.5 mb-5 text-xs">
                  {/* 1. Business Problem */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="font-mono text-[10px] uppercase font-bold text-sky-400 tracking-wider block mb-1">
                      Business Problem
                    </span>
                    <p className="text-slate-300 leading-relaxed text-[11px] sm:text-xs">
                      {project.caseStudy.problem}
                    </p>
                  </div>

                  {/* 2. Tools Used */}
                  <div>
                    <span className="font-mono text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
                      Tools Used
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900 text-sky-300 border border-slate-700/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 3. Key Analysis */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="font-mono text-[10px] uppercase font-bold text-indigo-400 tracking-wider block mb-1">
                      Key Analysis
                    </span>
                    <p className="text-slate-300 leading-relaxed text-[11px] sm:text-xs">
                      {project.caseStudy.analysis}
                    </p>
                  </div>

                  {/* 4. Insights */}
                  <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-500/20">
                    <span className="font-mono text-[10px] uppercase font-bold text-indigo-300 tracking-wider block mb-1">
                      Insights Surfaced
                    </span>
                    <p className="text-slate-300 leading-relaxed text-[11px] sm:text-xs">
                      {project.caseStudy.keyInsights}
                    </p>
                  </div>

                  {/* 5. Results */}
                  <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300">
                    <span className="font-mono text-[10px] uppercase font-bold text-emerald-400 tracking-wider block mb-1 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Results & Impact
                    </span>
                    <p className="text-slate-200 leading-relaxed text-[11px] sm:text-xs">
                      {project.caseStudy.result}
                    </p>
                  </div>
                </div>

              </div>

              {/* Action Buttons: [CASE STUDY] [GITHUB] [DEMO] */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/40 hover:bg-sky-500 hover:text-slate-950 transition-all shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>VIEW CASE STUDY</span>
                </button>

                <div className="flex items-center gap-2">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono text-emerald-400 hover:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/10 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 transition-colors"
                      title="GitHub Repository"
                      aria-label="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Comprehensive Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#111827] rounded-2xl border border-sky-500/30 shadow-2xl flex flex-col overflow-hidden">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-[#0B1020]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                <span className="font-mono text-xs uppercase text-slate-400">
                  PROJECT CASE STUDY // {selectedProject.id.toUpperCase()}
                </span>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Structured Case Study */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-sm text-slate-300">
              
              {/* Title & Category */}
              <div>
                <span className="text-xs font-mono uppercase px-2.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-2">
                  {selectedProject.name}
                </h3>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.technologies.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded text-xs font-mono bg-slate-900 border border-slate-700 text-slate-300">
                    {t}
                  </span>
                ))}
              </div>

              {/* Structured Case Study Sequence */}
              <div className="space-y-4 pt-2">
                
                {/* 1. PROBLEM */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] font-mono uppercase text-sky-400 font-bold mb-1">
                    PROBLEM
                  </div>
                  <p className="leading-relaxed">{selectedProject.caseStudy.problem}</p>
                </div>

                {/* 2. DATA / INPUT */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] font-mono uppercase text-sky-400 font-bold mb-1">
                    DATA / INPUT
                  </div>
                  <p className="leading-relaxed">{selectedProject.caseStudy.dataInput}</p>
                </div>

                {/* 3. TECHNOLOGY */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] font-mono uppercase text-sky-400 font-bold mb-1">
                    TECHNOLOGY
                  </div>
                  <p className="leading-relaxed">{selectedProject.caseStudy.technology}</p>
                </div>

                {/* 4. PROCESS */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] font-mono uppercase text-sky-400 font-bold mb-1">
                    PROCESS
                  </div>
                  <p className="leading-relaxed">{selectedProject.caseStudy.process}</p>
                </div>

                {/* 5. ANALYSIS */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] font-mono uppercase text-sky-400 font-bold mb-1">
                    ANALYSIS
                  </div>
                  <p className="leading-relaxed">{selectedProject.caseStudy.analysis}</p>
                </div>

                {/* 6. RESULT */}
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200">
                  <div className="text-[11px] font-mono uppercase text-emerald-400 font-bold mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    RESULT & OUTCOME
                  </div>
                  <p className="leading-relaxed">{selectedProject.caseStudy.result}</p>
                </div>

                {/* 7. KEY INSIGHTS */}
                <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-200">
                  <div className="text-[11px] font-mono uppercase text-indigo-400 font-bold mb-1">
                    KEY INSIGHTS
                  </div>
                  <p className="leading-relaxed">{selectedProject.caseStudy.keyInsights}</p>
                </div>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-800 bg-[#0B1020] flex items-center justify-between">
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-white border border-slate-700 hover:border-sky-400 hover:text-sky-400 transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              ) : <div />}

              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-sky-500 text-slate-950 hover:bg-sky-400 transition-all"
              >
                Close Case Study
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
