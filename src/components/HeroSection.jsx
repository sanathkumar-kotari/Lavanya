import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Cpu,
  Database,
  Layers,
  Mail,
  MapPin,
  Printer,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { EASE_OUT_EXPO, SpotlightCard, useMediaQuery } from './MotionPrimitives';

const PILLARS = [
  {
    icon: Layers,
    label: 'Backend & APIs',
    stack: 'Python · FastAPI · PHP · Laravel · Spring Boot',
    tone: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    icon: Sparkles,
    label: 'AI / RAG Pipelines',
    stack: 'Chunking · Embeddings · Vector Retrieval · Chatbots',
    tone: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    icon: Database,
    label: 'Data, DevOps & FinTech',
    stack: 'PostgreSQL · MySQL · Docker · Nginx · PhonePe · LiveKit',
    tone: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  },
];

export default function HeroSection({ onNavigate }) {
  const isDesktop = useMediaQuery('(min-width: 768px)', false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  const auraY = useTransform(smoothProgress, [0, 1], [0, 140]);
  const leftY = useTransform(smoothProgress, [0, 1], [0, 32]);
  const cardY = useTransform(smoothProgress, [0, 1], [0, 72]);
  const cardRotateX = useTransform(smoothProgress, [0, 1], [0, -6]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.85, 1], [1, 0.85, 0.4]);

  return (
    <section
      id="about"
      ref={heroRef}
      className="relative overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-16"
    >
      {/* Zero-blur radial aura (fast on mobile & desktop GPUs) */}
      <motion.div
        aria-hidden="true"
        style={isDesktop ? { y: auraY } : undefined}
        className="pointer-events-none absolute -top-28 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full opacity-90"
        initial={false}
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(16,185,129,0.16) 0%, rgba(56,189,248,0.08) 45%, transparent 72%)',
          }}
        />
      </motion.div>

      <motion.div
        style={isDesktop ? { opacity: heroOpacity } : undefined}
        className="relative mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            style={isDesktop ? { y: leftY } : undefined}
            className="lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border px-3.5 py-1.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span
                className="font-mono-label text-xs font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                {PROFILE.role}
              </span>
              <span style={{ color: 'var(--border-strong)' }}>•</span>
              <span
                className="inline-flex items-center gap-1 text-xs"
                style={{ color: 'var(--text-secondary)' }}
              >
                <MapPin className="h-3 w-3 text-emerald-400" />
                {PROFILE.shortLocation}
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.06, ease: EASE_OUT_EXPO }}
                className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
                style={{ color: 'var(--text-primary)', lineHeight: 1.08 }}
              >
                Venkata Lavanya{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
                  Mendu
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-4 font-display text-lg font-medium sm:text-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-4 max-w-2xl text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.objective}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="no-print mt-7 flex flex-wrap items-center gap-3"
            >
              <motion.button
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition-colors hover:bg-emerald-400"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.button>

              <motion.button
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-colors hover:border-emerald-500/40"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Mail className="h-4 w-4 text-emerald-400" />
                Get in Touch
              </motion.button>

              <motion.button
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors hover:border-emerald-500/35"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
                title="Print or save portfolio as PDF"
              >
                <Printer className="h-4 w-4" />
                Save PDF
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3D Engineering Dossier Card */}
          <motion.div
            style={
              isDesktop
                ? { y: cardY, rotateX: cardRotateX, transformPerspective: 1100 }
                : undefined
            }
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <SpotlightCard
              tiltStrength={8}
              className="rounded-3xl p-5 shadow-2xl shadow-black/20 sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <p
                      className="font-mono-label text-[11px] font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      Engineering Focus
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Production Architecture
                    </p>
                  </div>
                </div>
                <span
                  className="font-mono-label rounded-lg border px-2.5 py-1 text-[11px]"
                  style={{
                    backgroundColor: 'var(--bg-surface-elevated)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  3 Yrs Exp
                </span>
              </div>

              <div className="space-y-3">
                {PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <motion.div
                      key={pillar.label}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.28 + idx * 0.07,
                        ease: EASE_OUT_EXPO,
                      }}
                      whileHover={isDesktop ? { x: 5, scale: 1.015 } : undefined}
                      className="rounded-2xl border p-4 transition-colors hover:border-emerald-500/30"
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${pillar.tone}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <h3
                            className="font-display text-sm font-semibold"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {pillar.label}
                          </h3>
                          <p
                            className="font-mono-label mt-1 text-xs leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {pillar.stack}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* 3D Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36, ease: EASE_OUT_EXPO }}
          className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4"
        >
          {PROFILE.highlights.map((item) => (
            <SpotlightCard key={item.label} tiltStrength={6} className="p-4 sm:p-5">
              <p
                className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.value}
              </p>
              <p
                className="mt-1 text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--accent-primary)' }}
              >
                {item.label}
              </p>
              <p
                className="mt-0.5 text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                {item.detail}
              </p>
            </SpotlightCard>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
