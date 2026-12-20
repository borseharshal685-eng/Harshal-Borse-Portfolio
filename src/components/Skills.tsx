import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  Code2, 
  LineChart, 
  Database, 
  BarChart3, 
  Cpu, 
  Layers, 
  CheckCircle,
  Sparkles,
  Search,
  Users
} from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const iconMap: Record<string, React.ReactNode> = {
    Code2: <Code2 className="w-5 h-5 text-sky-400" />,
    LineChart: <LineChart className="w-5 h-5 text-indigo-400" />,
    Database: <Database className="w-5 h-5 text-emerald-400" />,
    BarChart3: <BarChart3 className="w-5 h-5 text-amber-400" />,
    Cpu: <Cpu className="w-5 h-5 text-cyan-300" />,
    Users: <Users className="w-5 h-5 text-emerald-400" />,
  };

  const categories = ['All', ...PORTFOLIO_DATA.skillGroups.map((g) => g.category)];

  const filteredGroups = PORTFOLIO_DATA.skillGroups
    .filter((g) => activeCategory === 'All' || g.category === activeCategory)
    .map((group) => {
      if (!searchQuery.trim()) return group;
      const filteredSkills = group.skills.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...group, skills: filteredSkills };
    })
    .filter((group) => group.skills.length > 0);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#0B1020]/45 backdrop-blur-sm border-b border-sky-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Command Skills & Tooling
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Proficiencies across languages and tools, data analysis, visualization &amp; BI, AI data operations, and soft skills.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-800">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20'
                    : 'bg-slate-900 text-slate-300 border border-slate-700 hover:border-slate-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Filter */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g., Python)..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
            />
          </div>

        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <div
              key={group.category}
              className="glass-card rounded-2xl p-6 border border-slate-700/70 hover:border-sky-400/40 flex flex-col justify-between transition-all group"
            >
              <div>
                {/* Group Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 group-hover:scale-105 transition-transform">
                    {iconMap[group.icon] || <Code2 className="w-5 h-5 text-sky-400" />}
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    {group.skills.length} Capabilities
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-sky-400 transition-colors">
                  {group.category}
                </h3>
                
                <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                  {group.description}
                </p>

                {/* Individual Skill Cards (No misleading % bars!) */}
                <div className="space-y-2.5">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`p-3 rounded-xl border transition-all ${
                        skill.highlight
                          ? 'bg-slate-900/90 border-sky-500/30 hover:border-sky-400'
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white font-mono flex items-center gap-1.5">
                          {skill.highlight && <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />}
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                            Core
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>

              </div>

              {/* Bottom footer */}
              <div className="mt-5 pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex items-center justify-between">
                <span>Verified in Portfolio</span>
                <span className="text-emerald-400">ACTIVE</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
