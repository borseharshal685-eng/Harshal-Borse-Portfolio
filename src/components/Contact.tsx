import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  Mail, 
  Linkedin, 
  Github, 
  MapPin, 
  Phone,
  Send, 
  Copy, 
  Check, 
  MessageSquare,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Data Analyst Role Inquiry',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please provide a valid email format';
    }
    if (!formData.message.trim()) errs.message = 'Inquiry details are required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Launch mailto URL
    const mailtoUrl = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${encodeURIComponent(
      formData.subject + ' - ' + formData.name
    )}&body=${encodeURIComponent(
      `Hello Harshal,\n\n${formData.message}\n\nSender: ${formData.name} (${formData.email})`
    )}`;
    window.location.href = mailtoUrl;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#111827]/50 backdrop-blur-sm border-b border-sky-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Communications Protocol</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Discuss Data Opportunities
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Open to entry-level Data Analyst and Business Analyst roles, Power BI dashboard projects, and data analytics opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Email Card */}
            <div className="glass-card p-6 rounded-2xl border border-slate-700/80 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Direct Email Contact</h3>
                  <p className="text-xs text-slate-400">Primary communication channel</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#0B1020] border border-slate-800 flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-mono text-sky-400 truncate">
                  {PORTFOLIO_DATA.personal.email}
                </span>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all shrink-0"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className="block w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-sky-500/15 text-sky-400 border border-sky-500/30 hover:bg-sky-500 hover:text-slate-950 text-center transition-all"
              >
                Send Direct Email
              </a>
            </div>

            {/* Social Links Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* LinkedIn */}
              <a
                href={PORTFOLIO_DATA.personal.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-card p-4 rounded-xl border border-slate-700/80 hover:border-indigo-400/50 flex items-center justify-between group transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-indigo-500/15 text-indigo-400">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">LinkedIn</div>
                    <div className="text-[10px] text-sky-400 font-mono break-all">{PORTFOLIO_DATA.personal.linkedinDisplay}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
              </a>

              {/* GitHub */}
              <a
                href={PORTFOLIO_DATA.personal.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-card p-4 rounded-xl border border-slate-700/80 hover:border-slate-500 flex items-center justify-between group transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-slate-800 text-slate-300">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">GitHub</div>
                    <div className="text-[10px] text-slate-400 font-mono break-all">{PORTFOLIO_DATA.personal.githubDisplay}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
              </a>
            </div>

            {/* Phone */}
            <a
              href={PORTFOLIO_DATA.personal.phoneHref}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 flex items-center gap-3 text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors"
            >
              <Phone className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Phone: {PORTFOLIO_DATA.personal.phone}</span>
            </a>

            {/* Geographic Location */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3 text-xs font-mono text-slate-400">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Location: {PORTFOLIO_DATA.personal.location}</span>
            </div>

          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-700/80 shadow-xl space-y-6">
              
              <div className="border-b border-slate-700/60 pb-3">
                <h3 className="text-lg font-bold text-white">Send Direct Role Inquiry</h3>
                <p className="text-xs text-slate-400 font-mono">Launches your default email client with your structured message</p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Alex Johnson"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B1020] border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition-colors"
                  />
                  {errors.name && <p className="text-red-400 text-[11px] font-mono mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B1020] border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition-colors"
                  />
                  {errors.email && <p className="text-red-400 text-[11px] font-mono mt-1">{errors.email}</p>}
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">
                    Inquiry Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B1020] border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">
                    Message Details *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe the opportunity, role requirements, or analytical project details..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B1020] border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition-colors resize-none"
                  />
                  {errors.message && <p className="text-red-400 text-[11px] font-mono mt-1">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 transition-all flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>

                {formSubmitted && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono text-center flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Email client launched with your message. Thank you for connecting!</span>
                  </div>
                )}
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
