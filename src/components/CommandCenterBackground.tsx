import React, { useEffect, useRef, useState } from 'react';

interface CommandCenterBackgroundProps {
  isDarkMode: boolean;
}

export const CommandCenterBackground: React.FC<CommandCenterBackgroundProps> = ({ isDarkMode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const [scrollY, setScrollY] = useState(0);

  // Parallax on scroll
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track mouse coordinates for gentle particle reaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mousePos.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Optimized Particle Canvas Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = window.innerWidth < 768;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Particle count: very low on mobile for silky smooth performance
    const count = isMobile ? 18 : 42;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      baseAlpha: number;
      pulseSpeed: number;
      phase: number;
    }

    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28, // Slow, random movement
        vy: (Math.random() - 0.5) * 0.28,
        size: Math.random() * 1.6 + 0.8,
        baseAlpha: Math.random() * 0.25 + 0.12,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let isDocumentVisible = true;
    const handleVisibilityChange = () => {
      isDocumentVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const render = () => {
      if (!isDocumentVisible || isReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const particleColor = isDarkMode ? '56, 189, 248' : '14, 165, 233';
      const lineColor = isDarkMode ? '129, 140, 248' : '99, 102, 241';

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Update position
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Subtle gentle mouse response (slight repulsion within 100px)
        const dxMouse = p1.x - mousePos.current.x;
        const dyMouse = p1.y - mousePos.current.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < 90 && distMouse > 0) {
          const force = (90 - distMouse) / 90 * 0.4;
          p1.x += (dxMouse / distMouse) * force;
          p1.y += (dyMouse / distMouse) * force;
        }

        // Boundary wrapping
        if (p1.x < -10) p1.x = width + 10;
        if (p1.x > width + 10) p1.x = -10;
        if (p1.y < -10) p1.y = height + 10;
        if (p1.y > height + 10) p1.y = -10;

        p1.phase += p1.pulseSpeed;
        const alpha = p1.baseAlpha + Math.sin(p1.phase) * 0.08;

        // Draw particle
        ctx.fillStyle = `rgba(${particleColor}, ${Math.max(0.04, alpha)})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles with very thin, subtle lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = isMobile ? 85 : 120;
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * (isDarkMode ? 0.08 : 0.06);
            ctx.strokeStyle = `rgba(${lineColor}, ${lineAlpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isDarkMode]);

  // Compute slight parallax offset for glowing orbs
  const parallaxOffset = scrollY * 0.06;

  return (
    <div 
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-500"
      aria-hidden="true"
    >
      {/* 1. Base Gradient Background */}
      <div 
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDarkMode
            ? 'bg-gradient-to-b from-[#060A16] via-[#0B1020] to-[#080D1A] opacity-100'
            : 'bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0] opacity-100'
        }`}
      />

      {/* 2. Animated Data Grid Lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70" />

      {/* 3. Soft Radial Glow / Aurora Atmosphere (Blue & Purple) */}
      {isDarkMode ? (
        <>
          {/* Top-Right Sky/Blue Glow */}
          <div
            className="absolute -top-32 right-1/4 w-[650px] h-[650px] rounded-full bg-sky-500/12 blur-[140px] animate-aurora"
            style={{ transform: `translateY(${parallaxOffset}px)` }}
          />

          {/* Middle-Left Purple/Indigo Glow */}
          <div
            className="absolute top-1/3 -left-28 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[130px] animate-aurora"
            style={{ 
              animationDelay: '3s',
              transform: `translateY(${-parallaxOffset * 0.8}px)` 
            }}
          />

          {/* Lower-Right Emerald/Teal Glow */}
          <div
            className="absolute bottom-1/4 right-10 w-[550px] h-[550px] rounded-full bg-emerald-500/8 blur-[130px] animate-aurora"
            style={{ 
              animationDelay: '6s',
              transform: `translateY(${parallaxOffset * 0.5}px)` 
            }}
          />
        </>
      ) : (
        <>
          {/* Light Mode Soft Glows */}
          <div
            className="absolute -top-24 right-1/4 w-[500px] h-[500px] rounded-full bg-sky-300/25 blur-[120px]"
            style={{ transform: `translateY(${parallaxOffset}px)` }}
          />
          <div
            className="absolute top-1/2 -left-20 w-[500px] h-[500px] rounded-full bg-indigo-200/25 blur-[120px]"
            style={{ transform: `translateY(${-parallaxOffset * 0.6}px)` }}
          />
        </>
      )}

      {/* 4. Subtle Animated Vertical Data Stream Lines */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Stream 1 */}
        <div 
          className="absolute top-0 left-[18%] w-[1px] h-32 bg-gradient-to-b from-transparent via-sky-400/40 to-transparent animate-data-stream-1"
        />
        {/* Stream 2 */}
        <div 
          className="absolute top-0 left-[55%] w-[1px] h-40 bg-gradient-to-b from-transparent via-indigo-400/35 to-transparent animate-data-stream-2"
        />
        {/* Stream 3 */}
        <div 
          className="absolute top-0 left-[84%] w-[1px] h-36 bg-gradient-to-b from-transparent via-sky-400/30 to-transparent animate-data-stream-3"
        />
      </div>

      {/* 5. Particle Canvas Layer */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
};
