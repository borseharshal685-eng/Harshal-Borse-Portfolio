import React, { useEffect, useState, useRef } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  FolderGit2, 
  Cpu, 
  Briefcase, 
  CheckCircle2, 
  TrendingUp,
  Sparkles
} from 'lucide-react';

export const QuickStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);

  const stats = PORTFOLIO_DATA.quickStats;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const duration = 1600; // ms
          const steps = 40;
          const stepTime = duration / steps;
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);

            setCounts(
              stats.map((stat) => Math.min(Math.round(stat.targetNumber * easeOutProgress), stat.targetNumber))
            );

            if (currentStep >= steps) {
              clearInterval(timer);
              setCounts(stats.map((s) => s.targetNumber));
            }
          }, stepTime);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated, stats]);

  const icons = [
    <FolderGit2 className="w-5 h-5 text-sky-400" />,
    <Cpu className="w-5 h-5 text-indigo-400" />,
    <Briefcase className="w-5 h-5 text-emerald-400" />,
    <CheckCircle2 className="w-5 h-5 text-sky-300" />,
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-12 relative z-10 border-y border-sky-500/10 bg-[#0E1527]/80 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-700/60 hover:border-sky-500/40 relative overflow-hidden group transition-all"
            >
              {/* Subtle top indicator bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-sky-400/40 to-transparent group-hover:via-sky-400 transition-colors" />

              <div className="flex items-start justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/70 group-hover:scale-110 transition-transform">
                  {icons[idx]}
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  METRIC_0{idx + 1}
                </span>
              </div>

              {/* Number with suffix */}
              <div className="flex items-baseline gap-1 my-1">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
                  {counts[idx] < 10 && stat.targetNumber < 10 ? `0${counts[idx]}` : counts[idx]}
                </span>
                <span className="text-xl sm:text-2xl font-bold text-sky-400">
                  {stat.suffix}
                </span>
              </div>

              {/* Label & Sublabel */}
              <h3 className="text-xs sm:text-sm font-bold text-slate-200 mt-1">
                {stat.label}
              </h3>
              <p className="text-[11px] font-mono text-slate-400 mt-0.5 leading-relaxed">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
