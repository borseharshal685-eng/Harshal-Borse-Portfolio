import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  Database, 
  Filter, 
  LineChart, 
  BarChart3, 
  Lightbulb, 
  ArrowRight, 
  ArrowDown, 
  Workflow,
  Sparkles
} from 'lucide-react';

export const DataPipeline: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Database: <Database className="w-6 h-6 text-sky-400" />,
    Filter: <Filter className="w-6 h-6 text-indigo-400" />,
    LineChart: <LineChart className="w-6 h-6 text-emerald-400" />,
    BarChart3: <BarChart3 className="w-6 h-6 text-amber-400" />,
    Lightbulb: <Lightbulb className="w-6 h-6 text-cyan-300" />,
  };

  const steps = PORTFOLIO_DATA.dataJourney;

  return (
    <section className="py-20 relative overflow-hidden bg-slate-950/40 backdrop-blur-sm border-b border-sky-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 uppercase tracking-wider">
            <Workflow className="w-3.5 h-3.5" />
            <span>End-to-End Pipeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            MY DATA JOURNEY
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From raw ingestion to strategic business value — how I transform complex figures into reliable insights.
          </p>
        </div>

        {/* Pipeline Flow (Horizontal on desktop, Vertical on mobile) */}
        <div className="relative">
          
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-0.5 -translate-y-8 bg-gradient-to-r from-sky-500/20 via-indigo-500/40 to-emerald-500/20 z-0" />

          {/* Grid of Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
            {steps.map((step, idx) => (
              <div
                key={step.id}
                className="glass-card rounded-2xl p-6 border border-slate-700/70 hover:border-sky-400/50 flex flex-col items-center text-center group transition-all relative"
              >
                {/* Step index badge */}
                <div className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400 mb-4 group-hover:border-sky-400 group-hover:text-sky-400 transition-colors">
                  STAGE 0{idx + 1}
                </div>

                {/* Step Icon */}
                <div className="relative w-14 h-14 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-sky-400/60 shadow-lg transition-transform duration-300">
                  {iconMap[step.icon]}
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-sky-400/80 group-hover:animate-ping" />
                </div>

                {/* Step Code/Name */}
                <span className="font-mono text-xs font-bold text-sky-400 tracking-wider mb-1">
                  {step.step}
                </span>

                <h3 className="text-base font-bold text-white mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.description}
                </p>

                {/* Mobile / Intermediate Arrow Indicator */}
                {idx < steps.length - 1 && (
                  <div className="lg:hidden mt-4 pt-3 border-t border-slate-800 w-full flex items-center justify-center text-sky-400/60">
                    <ArrowDown className="w-4 h-4 animate-bounce" />
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
