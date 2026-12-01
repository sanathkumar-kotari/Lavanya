import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import ThreeSceneCanvas from './components/ThreeSceneCanvas';
import {
  ScrollProgressBar,
  SectionScrollRail,
  SectionTransitionDivider,
  TechMarqueeRibbon,
} from './components/MotionPrimitives';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const lenisRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted mobile privacy modes
    }
  }, [theme]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isTouchDevice =
      window.innerWidth < 768 ||
      window.matchMedia('(pointer: coarse)').matches;

    if (prefersReducedMotion || isTouchDevice) return undefined;

    const lenis = new Lenis({
      lerp: 0.065,
      smoothWheel: true,
      wheelMultiplier: 0.88,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (targetId) => {
    if (targetId === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.25 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const element = document.getElementById(targetId);
    if (!element) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, { offset: -72, duration: 1.3 });
    } else {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-architectural-grid relative min-h-screen">
        <ThreeSceneCanvas theme={theme} />
        <ScrollProgressBar />
        <SectionScrollRail onNavigate={handleNavigate} />
        <Navbar
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
          onNavigate={handleNavigate}
        />

        <main className="relative z-10">
          <HeroSection onNavigate={handleNavigate} />
          <TechMarqueeRibbon />
          <ExperienceSection />
          <SectionTransitionDivider label="02 · Stack" />
          <SkillsSection />
          <SectionTransitionDivider label="03 · Work" />
          <ProjectsSection />
          <SectionTransitionDivider label="04 · Background" />
          <EducationSection />
          <SectionTransitionDivider label="05 · Contact" />
          <ContactSection onScrollTop={() => handleNavigate('top')} />
        </main>
      </div>
    </MotionConfig>
  );
}
