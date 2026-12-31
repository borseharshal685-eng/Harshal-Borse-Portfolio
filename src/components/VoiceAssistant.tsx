import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, Navigation, AlertCircle } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

// Type definitions for Speech Recognition
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message?: string;
}

interface IWindow extends Window {
  SpeechRecognition?: any;
  webkitSpeechRecognition?: any;
}

export interface VoiceAssistantProps {
  variant?: 'prominent' | 'floating' | 'docked';
  className?: string;
}

// Commands specification
export const VOICE_COMMANDS = [
  { label: 'Tell me about Harshal', query: 'Tell me about Harshal', target: '#about' },
  { label: 'What skills does Harshal have?', query: 'What skills does Harshal have?', target: '#skills' },
  { label: 'Show me the projects', query: 'Show me the projects', target: '#projects' },
  { label: 'Show me experience', query: 'Show me experience', target: '#experience' },
  { label: 'Show me the resume', query: 'Show me the resume', target: '#resume' },
  { label: 'Open LinkedIn', query: 'Open LinkedIn', target: 'linkedin' },
  { label: 'Contact Harshal', query: 'Contact Harshal', target: '#contact' },
  { label: 'Go home', query: 'Go home', target: '#home' },
];

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({
  variant = 'prominent',
  className = '',
}) => {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [status, setStatus] = useState<'idle' | 'listening' | 'processing' | 'speaking' | 'error'>('idle');
  const [transcript, setTranscript] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('Tap orb to speak commands');
  const [recognizedCommand, setRecognizedCommand] = useState<string>('');
  const [isSupported, setIsSupported] = useState<boolean>(true);

  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Initialize Speech Synthesis and Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;

      const win = window as unknown as IWindow;
      const SpeechRecognitionClass = win.SpeechRecognition || win.webkitSpeechRecognition;

      if (!SpeechRecognitionClass) {
        setIsSupported(false);
        setStatusMessage('Browser speech recognition not supported. You can tap quick voice commands.');
      }
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  // Speak helper
  const speakResponse = useCallback((text: string, onComplete?: () => void) => {
    if (!synthRef.current) {
      if (onComplete) onComplete();
      return;
    }

    // Cancel any ongoing speech
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';

    // Try to find a natural English voice
    const voices = synthRef.current.getVoices();
    const naturalVoice = voices.find(
      (v) =>
        (v.lang.startsWith('en') && v.name.includes('Natural')) ||
        v.name.includes('Google') ||
        v.name.includes('Samantha') ||
        v.name.includes('David') ||
        (v.lang.startsWith('en') && !v.name.includes('Whisper'))
    );
    if (naturalVoice) {
      utterance.voice = naturalVoice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setStatus('speaking');
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setStatus('idle');
      if (onComplete) onComplete();
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setStatus('idle');
      if (onComplete) onComplete();
    };

    synthRef.current.speak(utterance);
  }, []);

  // Command Execution
  const executeCommand = useCallback(
    (rawText: string) => {
      const text = rawText.toLowerCase().trim();
      setTranscript(rawText);
      setStatus('processing');

      // Helper to scroll
      const scrollToId = (id: string) => {
        const el = document.querySelector(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      // 1. Tell me about Harshal / About
      if (
        text.includes('about') ||
        text.includes('who is') ||
        text.includes('tell me') ||
        text.includes('harshal borse') ||
        text.includes('yourself') ||
        text.includes('background')
      ) {
        setRecognizedCommand('Tell me about Harshal');
        setStatusMessage('Navigating to About section');
        scrollToId('#about');
        speakResponse(
          'Harshal Borse is a Data Analyst skilled in Python, SQL, Microsoft Excel, Power BI and DAX, with internship experience at Bits And Bytes Services and AI data development project work with Snorkel AI.'
        );
        return;
      }

      // 2. Show my skills / Skills
      if (
        text.includes('skill') ||
        text.includes('stack') ||
        text.includes('technologies') ||
        text.includes('python') ||
        text.includes('power bi') ||
        text.includes('excel') ||
        text.includes('sql')
      ) {
        setRecognizedCommand('Show my skills');
        setStatusMessage('Navigating to Skills section');
        scrollToId('#skills');
        speakResponse(
          "Here are Harshal's core analytical capabilities: Python with Pandas and NumPy, SQL, Microsoft Excel, Power BI and DAX."
        );
        return;
      }

      // 3. Show projects / Projects
      if (
        text.includes('project') ||
        text.includes('portfolio') ||
        text.includes('work') ||
        text.includes('built') ||
        text.includes('dashboard') ||
        text.includes('case study')
      ) {
        setRecognizedCommand('Show projects');
        setStatusMessage('Navigating to Projects section');
        scrollToId('#projects');
        speakResponse(
          'Navigating to projects. Harshal has built an HR Analytics and Employee Attrition Dashboard in Power BI, and Seva Setu, an NGO and donation platform.'
        );
        return;
      }

      // 4. Show experience / Experience
      if (
        text.includes('experience') ||
        text.includes('bits') ||
        text.includes('snorkel') ||
        text.includes('internship') ||
        text.includes('job') ||
        text.includes('career') ||
        text.includes('role')
      ) {
        setRecognizedCommand('Show experience');
        setStatusMessage('Navigating to Experience section');
        scrollToId('#experience');
        speakResponse(
          'Showing Harshal’s experience as a Data Analytics Intern at Bits And Bytes Services, and his AI data development project with Snorkel AI.'
        );
        return;
      }

      // 5. Show resume / Resume
      if (
        text.includes('resume') ||
        text.includes('cv') ||
        text.includes('curriculum') ||
        text.includes('download resume') ||
        text.includes('pdf')
      ) {
        setRecognizedCommand('Show resume');
        setStatusMessage('Navigating to Resume section');
        scrollToId('#resume');
        speakResponse(
          'Here is Harshal’s verified resume. You can download the PDF or inspect it directly in your browser.'
        );
        return;
      }

      // 6. Contact Harshal / Contact
      if (
        text.includes('contact') ||
        text.includes('email') ||
        text.includes('hire') ||
        text.includes('touch') ||
        text.includes('reach') ||
        text.includes('message')
      ) {
        setRecognizedCommand('Contact Harshal');
        setStatusMessage('Navigating to Contact section');
        scrollToId('#contact');
        speakResponse(
          `Opening the contact section. You can reach Harshal at ${PORTFOLIO_DATA.personal.email}, or send a direct inquiry via the form.`
        );
        return;
      }

      // 7. Open LinkedIn
      if (text.includes('linkedin') || text.includes('social') || text.includes('profile link')) {
        setRecognizedCommand('Open LinkedIn');
        setStatusMessage('Opening LinkedIn profile in new tab');
        window.open(PORTFOLIO_DATA.personal.linkedinUrl, '_blank', 'noopener,noreferrer');
        speakResponse('Opening Harshal’s LinkedIn profile in a new tab.');
        return;
      }

      // 8. Go home / Top
      if (
        text.includes('home') ||
        text.includes('top') ||
        text.includes('start') ||
        text.includes('hero') ||
        text.includes('back to top')
      ) {
        setRecognizedCommand('Go home');
        setStatusMessage('Navigating to Home');
        scrollToId('#home');
        speakResponse('Returning to the top of Harshal’s portfolio.');
        return;
      }

      // Fallback
      setRecognizedCommand(`Heard: "${rawText}"`);
      setStatusMessage('Command not matched. Try saying "Show skills" or "Show projects"');
      speakResponse(
        `I heard you say: ${rawText}. Try saying: Show skills, show projects, show experience, show resume, or contact Harshal.`
      );
    },
    [speakResponse]
  );

  // Toggle listening
  const toggleListening = () => {
    // If speaking, stop speech
    if (isSpeaking) {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
      setIsSpeaking(false);
      setStatus('idle');
      setStatusMessage('Voice paused. Tap orb to speak.');
      return;
    }

    // If currently listening, stop
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsListening(false);
      setStatus('idle');
      setStatusMessage('Listening stopped. Tap orb to speak.');
      return;
    }

    // Start listening
    const win = window as unknown as IWindow;
    const SpeechRecognitionClass = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      setIsSupported(false);
      setStatus('error');
      setStatusMessage('Web Speech is not supported on this browser. Click any voice command below.');
      speakResponse('Speech recognition is not supported on this browser. You can tap any voice command below.');
      return;
    }

    try {
      const recognition = new SpeechRecognitionClass();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setStatus('listening');
        setTranscript('');
        setStatusMessage('Listening... say a command like "Show projects"');
      };

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const currentText = finalTranscript || interimTranscript;
        setTranscript(currentText);

        if (finalTranscript) {
          executeCommand(finalTranscript);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setStatus('error');
          setStatusMessage('Microphone access blocked. Click any quick command below.');
        } else if (event.error === 'no-speech') {
          setStatus('idle');
          setStatusMessage('No speech detected. Tap orb to try again.');
        } else {
          setStatus('idle');
          setStatusMessage(`Status: ${event.error}. Tap orb to retry.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        if (status === 'listening') {
          setStatus('idle');
        }
      };

      recognition.start();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
      setStatus('error');
      setStatusMessage('Could not activate microphone. Tap any quick command below.');
    }
  };

  // Click on a quick command chip
  const handleQuickCommand = (cmdText: string) => {
    executeCommand(cmdText);
  };

  /* =========================================================================
     VARIANT 1: PROMINENT (Hero Section Showcase)
     ========================================================================= */
  if (variant === 'prominent') {
    return (
      <div className={`relative w-full ${className}`}>
        {/* Main Voice Command Card */}
        <div className="relative rounded-3xl bg-slate-900/80 border border-sky-500/30 p-5 sm:p-6 backdrop-blur-xl shadow-2xl shadow-sky-500/10 overflow-hidden">
          {/* Ambient Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-3 mb-5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
                VOICE-FIRST AI ASSISTANT
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Natural Voice Navigation</span>
            </div>
          </div>

          {/* Center Stage: The Interactive Voice Orb */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            
            {/* The Orb Button with Concentric Animated Sonic Rings */}
            <div className="relative flex items-center justify-center shrink-0">
              {/* Outer radiating sound waves when listening */}
              {isListening && (
                <>
                  <motion.div
                    className="absolute rounded-full border border-sky-400/40"
                    initial={{ width: 80, height: 80, opacity: 0.8 }}
                    animate={{ width: 140, height: 140, opacity: 0 }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute rounded-full border border-emerald-400/40"
                    initial={{ width: 80, height: 80, opacity: 0.8 }}
                    animate={{ width: 180, height: 180, opacity: 0 }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut', delay: 0.6 }}
                  />
                </>
              )}

              {/* Pulsing ring when speaking */}
              {isSpeaking && (
                <motion.div
                  className="absolute rounded-full border-2 border-emerald-400/60"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.7, 0.2, 0.7] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  style={{ width: 110, height: 110 }}
                />
              )}

              {/* Interactive Orb Sphere */}
              <button
                onClick={toggleListening}
                type="button"
                aria-label={isListening ? 'Stop listening' : isSpeaking ? 'Stop speaking' : 'Start voice assistant'}
                className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-xl focus:outline-none focus:ring-4 ${
                  isListening
                    ? 'bg-gradient-to-tr from-sky-500 via-cyan-400 to-emerald-400 ring-4 ring-sky-400/50 shadow-sky-500/50 scale-105'
                    : isSpeaking
                    ? 'bg-gradient-to-tr from-emerald-500 via-teal-400 to-sky-400 ring-4 ring-emerald-400/50 shadow-emerald-500/50 scale-105'
                    : 'bg-gradient-to-tr from-slate-900 via-slate-800 to-sky-950 border border-sky-500/40 hover:border-sky-400 hover:shadow-sky-500/30 hover:scale-105 focus:ring-sky-400/40'
                }`}
              >
                {/* Core Icon */}
                {isListening ? (
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="flex flex-col items-center"
                  >
                    <Mic className="w-8 h-8 text-slate-950" />
                  </motion.div>
                ) : isSpeaking ? (
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="flex flex-col items-center"
                  >
                    <Volume2 className="w-8 h-8 text-slate-950" />
                  </motion.div>
                ) : (
                  <Mic className="w-8 h-8 text-sky-400" />
                )}

                {/* Subtext under icon */}
                <span
                  className={`text-[9px] font-mono font-bold tracking-wider uppercase mt-1 ${
                    isListening || isSpeaking ? 'text-slate-950' : 'text-slate-300'
                  }`}
                >
                  {isListening ? 'LISTENING' : isSpeaking ? 'SPEAKING' : 'TAP TO TALK'}
                </span>
              </button>
            </div>

            {/* Right: Live Audio Telemetry, Transcript & Feedback */}
            <div className="flex-1 space-y-3 w-full">
              
              {/* Dynamic Status Banner */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="flex items-center gap-1 shrink-0">
                    {/* 4 Animated frequency equalizer bars */}
                    {[1, 2, 3, 4].map((bar) => (
                      <motion.span
                        key={bar}
                        className={`w-1 rounded-full ${
                          isListening
                            ? 'bg-sky-400'
                            : isSpeaking
                            ? 'bg-emerald-400'
                            : 'bg-slate-700'
                        }`}
                        animate={
                          isListening || isSpeaking
                            ? { height: [6, 18, 8, 22, 6] }
                            : { height: 8 }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 0.6 + bar * 0.15,
                          ease: 'easeInOut',
                        }}
                        style={{ height: 8 }}
                      />
                    ))}
                  </div>

                  <div className="truncate">
                    <div className="text-xs font-mono font-semibold text-white truncate">
                      {statusMessage}
                    </div>
                    {transcript && (
                      <div className="text-[11px] font-mono text-sky-400 truncate">
                        "{transcript}"
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Stop Button if speaking */}
                {isSpeaking && (
                  <button
                    onClick={() => {
                      if (synthRef.current) synthRef.current.cancel();
                      setIsSpeaking(false);
                      setStatus('idle');
                      setStatusMessage('Speech stopped.');
                    }}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs shrink-0"
                    title="Mute voice"
                  >
                    <VolumeX className="w-4 h-4 text-red-400" />
                  </button>
                )}
              </div>

              {/* Recognized Intent Confirmation (if any) */}
              {recognizedCommand && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-300">
                  <Navigation className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>
                    Executed Intent: <strong className="text-white">{recognizedCommand}</strong>
                  </span>
                </div>
              )}

              {/* Clickable Quick Command Chips */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block">
                  Visitors can say or tap:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {VOICE_COMMANDS.map((cmd) => (
                    <button
                      key={cmd.label}
                      onClick={() => handleQuickCommand(cmd.query)}
                      type="button"
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-800/80 hover:bg-sky-500/20 hover:text-sky-300 hover:border-sky-500/40 border border-slate-700/80 text-slate-300 transition-all active:scale-95"
                    >
                      "{cmd.label}"
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Micro-notice: No chatbot */}
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Voice-First Assistant • Web Speech API Powered
            </span>
            <span>No text chat windows required</span>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     VARIANT 2: FLOATING DOCKED CORNER ORB (Available everywhere as user scrolls)
     ========================================================================= */
  return (
    <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2.5 ${className}`}>
      
      {/* Floating Status / Recognized Pill when active */}
      <AnimatePresence>
        {(isListening || isSpeaking || recognizedCommand) && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="max-w-xs sm:max-w-sm rounded-2xl bg-slate-900/95 border border-sky-500/40 p-3 shadow-2xl backdrop-blur-xl font-mono text-xs text-slate-200 space-y-1.5 pointer-events-auto"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1.5">
              <span className="text-[10px] uppercase font-bold text-sky-400 flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isListening ? 'bg-sky-400 animate-ping' : isSpeaking ? 'bg-emerald-400' : 'bg-slate-400'}`} />
                {isListening ? 'Listening...' : isSpeaking ? 'Harshal AI Speaking' : 'Recognized'}
              </span>
              {isSpeaking && (
                <button
                  onClick={() => {
                    if (synthRef.current) synthRef.current.cancel();
                    setIsSpeaking(false);
                    setStatus('idle');
                  }}
                  className="text-slate-400 hover:text-white"
                  title="Mute"
                >
                  <VolumeX className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <p className="text-xs text-white leading-snug">
              {transcript ? `"${transcript}"` : statusMessage}
            </p>

            {recognizedCommand && (
              <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                <Navigation className="w-3 h-3" />
                <span>Action: {recognizedCommand}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Glowing Orb Button */}
      <div className="relative group">
        {/* Radiating concentric sound rings */}
        {isListening && (
          <>
            <motion.div
              className="absolute -inset-3 rounded-full border border-sky-400/50 pointer-events-none"
              animate={{ scale: [1, 1.4, 1.8], opacity: [0.8, 0.4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.div
              className="absolute -inset-6 rounded-full border border-emerald-400/40 pointer-events-none"
              animate={{ scale: [1, 1.3, 1.6], opacity: [0.6, 0.3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut', delay: 0.4 }}
            />
          </>
        )}

        {/* The Button */}
        <button
          onClick={toggleListening}
          type="button"
          aria-label={isListening ? 'Stop listening' : isSpeaking ? 'Stop speaking' : 'Activate Voice Assistant'}
          className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl focus:outline-none focus:ring-4 ${
            isListening
              ? 'bg-gradient-to-tr from-sky-400 via-cyan-400 to-emerald-400 text-slate-950 ring-4 ring-sky-400/50 shadow-sky-400/50 scale-110'
              : isSpeaking
              ? 'bg-gradient-to-tr from-emerald-500 via-teal-400 to-sky-400 text-slate-950 ring-4 ring-emerald-400/50 shadow-emerald-400/50 scale-110'
              : 'bg-slate-900 border-2 border-sky-500/50 text-sky-400 hover:border-sky-300 hover:scale-105 shadow-sky-500/20'
          }`}
        >
          {isListening ? (
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
              <Mic className="w-6 h-6 text-slate-950" />
            </motion.div>
          ) : isSpeaking ? (
            <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 0.8 }}>
              <Volume2 className="w-6 h-6 text-slate-950" />
            </motion.div>
          ) : (
            <Mic className="w-6 h-6 text-sky-400" />
          )}
        </button>

        {/* Hover Tooltip when Idle */}
        {!isListening && !isSpeaking && (
          <span className="absolute bottom-full right-0 mb-2 px-3 py-1 rounded-xl bg-slate-900/95 border border-sky-500/30 text-[11px] font-mono text-slate-200 whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Voice Assistant • Tap to speak
          </span>
        )}
      </div>

    </div>
  );
};

