import React, { useState, useEffect } from 'react';
import { CommandCenterBackground } from './components/CommandCenterBackground';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickStats } from './components/QuickStats';
import { DataPipeline } from './components/DataPipeline';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { InteractiveDashboard } from './components/InteractiveDashboard';
import { TerminalSection } from './components/TerminalSection';
import { Education } from './components/Education';
import { ResumeSection } from './components/ResumeSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VoiceAssistant } from './components/VoiceAssistant';

export function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Default to dark first (AI Data Command Center theme)
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen text-slate-100 flex flex-col font-sans selection:bg-sky-400 selection:text-slate-950 transition-colors duration-400">
      {/* 1. Layered Futuristic Background System */}
      <CommandCenterBackground isDarkMode={isDarkMode} />

      {/* 2. Desktop Custom Precision Cursor */}
      <CustomCursor />

      {/* 3. Sticky Navigation Bar */}
      <Navbar isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />

      {/* 4. Main Content Sections (Layered Above Background) */}
      <main className="relative z-10 flex-grow">
        {/* Hero Section with Data-to-Insight Visualization */}
        <Hero />

        {/* Animated Quick Stats */}
        <QuickStats />

        {/* Data Analytics Pipeline ("MY DATA JOURNEY") */}
        <DataPipeline />

        {/* About Section */}
        <About />

        {/* Skills Section */}
        <Skills />

        {/* Experience Timeline */}
        <Experience />

        {/* Projects & Case Studies */}
        <Projects />

        {/* Interactive Retail Analytics Dashboard */}
        <InteractiveDashboard />

        {/* Interactive Terminal Section */}
        <TerminalSection />

        {/* Education & Certifications */}
        <Education />

        {/* Resume Download CTA & In-Browser Preview */}
        <ResumeSection />

        {/* Contact Channels & Validated Form */}
        <Contact />
      </main>

      {/* Persistent Floating Corner Voice Assistant */}
      <VoiceAssistant variant="floating" />

      {/* 5. Minimal Command Center Footer */}
      <Footer />
    </div>
  );
}

export default App;
