import React, { useState, useEffect, useRef } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Terminal as TerminalIcon, Play, RotateCcw, Check, Sparkles, Send } from 'lucide-react';

interface TerminalLine {
  id: string;
  type: 'command' | 'output' | 'info';
  content: string;
}

export const TerminalSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [hasTriggered, setHasTriggered] = useState(false);

  const defaultSequence = [
    { cmd: 'whoami', out: 'Harshal Borse' },
    { cmd: 'role', out: 'Data Analyst | Business Analyst' },
    { cmd: 'skills', out: 'Python • SQL • Excel • Power BI • DAX' },
    { cmd: 'focus', out: 'Data Analytics + Business Intelligence' },
    { cmd: 'status', out: 'System Operational // Open to Data Analyst & Business Analyst Roles' },
  ];

  const runAnimation = () => {
    setIsRunning(true);
    setLines([]);

    let delay = 200;

    defaultSequence.forEach((item, index) => {
      // Type command
      setTimeout(() => {
        setLines((prev) => [
          ...prev,
          { id: `cmd-${index}-${Date.now()}`, type: 'command', content: `$ ${item.cmd}` },
        ]);
      }, delay);

      delay += 550;

      // Print output
      setTimeout(() => {
        setLines((prev) => [
          ...prev,
          { id: `out-${index}-${Date.now()}`, type: 'output', content: item.out },
        ]);

        if (index === defaultSequence.length - 1) {
          setIsRunning(false);
        }
      }, delay);

      delay += 400;
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          runAnimation();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const cmd = inputVal.trim().toLowerCase();
    const newLines: TerminalLine[] = [
      ...lines,
      { id: `custom-cmd-${Date.now()}`, type: 'command', content: `$ ${inputVal}` },
    ];

    if (cmd === 'help') {
      newLines.push({
        id: `help-${Date.now()}`,
        type: 'output',
        content: 'Available commands: whoami, role, skills, focus, contact, clear, replay',
      });
    } else if (cmd === 'whoami') {
      newLines.push({ id: `out-${Date.now()}`, type: 'output', content: PORTFOLIO_DATA.personal.name });
    } else if (cmd === 'role') {
      newLines.push({ id: `out-${Date.now()}`, type: 'output', content: PORTFOLIO_DATA.personal.roleHeadline });
    } else if (cmd === 'skills') {
      newLines.push({ id: `out-${Date.now()}`, type: 'output', content: 'Python (Pandas, NumPy) • SQL • Excel • Power BI • DAX • EDA' });
    } else if (cmd === 'focus') {
      newLines.push({ id: `out-${Date.now()}`, type: 'output', content: 'Data Analytics + Business Intelligence' });
    } else if (cmd === 'contact') {
      newLines.push({ id: `out-${Date.now()}`, type: 'output', content: `Email: ${PORTFOLIO_DATA.personal.email} | LinkedIn: ${PORTFOLIO_DATA.personal.linkedinUrl}` });
    } else if (cmd === 'clear') {
      setLines([]);
      setInputVal('');
      return;
    } else if (cmd === 'replay') {
      setInputVal('');
      runAnimation();
      return;
    } else {
      newLines.push({
        id: `err-${Date.now()}`,
        type: 'info',
        content: `command not recognized: "${cmd}". Type "help" for a list of commands.`,
      });
    }

    setLines(newLines);
    setInputVal('');
  };

  return (
    <section 
      ref={sectionRef}
      className="py-20 relative overflow-hidden bg-[#0B1020]/45 backdrop-blur-sm border-b border-sky-500/10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 uppercase tracking-wider">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>Interactive Terminal</span>
          </div>

          <button
            onClick={runAnimation}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-700 text-slate-300 hover:text-sky-400 hover:border-sky-500/40 transition-colors disabled:opacity-50"
            title="Replay sequence"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Replay</span>
          </button>
        </div>

        {/* Terminal Console Box */}
        <div className="rounded-2xl bg-[#070D1E] border border-sky-500/30 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
          
          {/* Chrome Top Bar */}
          <div className="bg-[#111827] px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 text-xs text-slate-400">harshal@command-center: ~ (zsh)</span>
            </div>
            <span className="text-[10px] text-slate-500">UTF-8</span>
          </div>

          {/* Console Content Window */}
          <div className="p-5 sm:p-6 min-h-[220px] max-h-[380px] overflow-y-auto space-y-2.5">
            {lines.map((line) => (
              <div key={line.id} className="leading-relaxed">
                {line.type === 'command' ? (
                  <span className="text-sky-400 font-bold">{line.content}</span>
                ) : line.type === 'output' ? (
                  <span className="text-emerald-300 pl-4 block">{line.content}</span>
                ) : (
                  <span className="text-amber-400 pl-4 block">{line.content}</span>
                )}
              </div>
            ))}

            {/* Interactive Input Prompt */}
            <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 pt-2">
              <span className="text-sky-400 font-bold">$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={isRunning ? "Simulating telemetric feed..." : "Type 'help' or any command (e.g. whoami, skills)..."}
                disabled={isRunning}
                className="flex-1 bg-transparent text-white focus:outline-none placeholder-slate-600 font-mono text-xs sm:text-sm"
              />
              <button
                type="submit"
                disabled={isRunning || !inputVal.trim()}
                className="text-slate-400 hover:text-sky-400 disabled:opacity-30"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Quick Command Suggestions Pill Bar */}
          <div className="px-4 py-2.5 bg-[#0B1020] border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
            <span>Quick:</span>
            {['whoami', 'role', 'skills', 'focus', 'contact', 'clear'].map((c) => (
              <button
                key={c}
                onClick={() => {
                  setInputVal(c);
                }}
                className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:border-sky-500/40 hover:text-sky-300 transition-colors"
              >
                {c}
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
