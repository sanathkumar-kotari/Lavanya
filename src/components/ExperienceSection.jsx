import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Briefcase, CheckCircle2, TrendingUp } from 'lucide-react';
import { EXPERIENCE } from '../data/resumeData';
import {
  EASE_OUT_EXPO,
  Scroll3DStage,
  SectionHeader,
  SpotlightCard,
  useMediaQuery,
} from './MotionPrimitives';

export default function ExperienceSection() {
  const isDesktop = useMediaQuery('(min-width: 768px)', false);
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  });
  const lineScaleY = useSpring(timelineProgress, {
    stiffness: 120,
    damping: 26,
  });

  const { scrollYProgress: columnParallax } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const leftColumnY = useTransform(columnParallax, [0, 1], [8, -8]);
  const rightColumnY = useTransform(columnParallax, [0, 1], [-6, 8]);

  return (
    <section id="experience" ref={sectionRef} className="py-11 sm:py-16">
      <Scroll3DStage className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01"
          eyebrow="Experience"
          title="Career & Engineering Impact"
          description="Progressed from Software Intern to Senior Software Engineer, shipping AI systems, multi-role dashboards, and production infrastructure."
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Company & Scroll-Linked 3D Progression Timeline */}
          <motion.div
            style={isDesktop ? { y: leftColumnY } : undefined}
            className="lg:col-span-5"
          >
              <SpotlightCard tiltStrength={5} className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3
                        className="font-display text-base font-bold leading-snug"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {EXPERIENCE.company}
                      </h3>
                      <p
                        className="mt-0.5 text-xs font-medium"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {EXPERIENCE.roleTitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <span
                    className="font-mono-label inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-surface-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                    {EXPERIENCE.period}
                  </span>
                </div>

                {/* Scroll-Linked Career Progression */}
                <div ref={timelineRef} className="relative mt-8 pl-6">
                  <div
                    className="absolute top-2 bottom-2 left-[7px] w-[2px] rounded-full"
                    style={{ backgroundColor: 'var(--border-subtle)' }}
                  />
                  <motion.div
                    style={{ scaleY: lineScaleY }}
                    className="absolute top-2 bottom-2 left-[7px] w-[2px] origin-top rounded-full bg-gradient-to-b from-emerald-400 via-cyan-400 to-sky-400 shadow-[0_0_10px_rgba(52,211,153,0.45)]"
                  />

                  <div className="space-y-6">
                    {EXPERIENCE.progression.map((step, index) => (
                      <motion.div
                        key={step.role}
                        initial={{ opacity: 0, x: -14, rotateY: -8 }}
                        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{
                          duration: 0.6,
                          delay: index * 0.12,
                          ease: EASE_OUT_EXPO,
                        }}
                        style={{ transformPerspective: 900 }}
                        className="relative"
                      >
                        <span
                          className={`absolute -left-6 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                            step.current
                              ? 'border-emerald-400 bg-emerald-400/25 shadow-[0_0_10px_rgba(52,211,153,0.6)]'
                              : 'border-cyan-400/60 bg-slate-900'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              step.current ? 'bg-emerald-400' : 'bg-cyan-400/70'
                            }`}
                          />
                        </span>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4
                            className="font-display text-sm font-bold"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {step.role}
                          </h4>
                          {step.current && (
                            <span className="font-mono-label rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                              Current
                            </span>
                          )}
                        </div>
                        <p
                          className="font-mono-label mt-0.5 text-[11px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {step.period}
                        </p>
                        <p
                          className="mt-1.5 text-xs leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {step.summary}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Right: Detailed Engineering Contributions */}
            <motion.div
              style={isDesktop ? { y: rightColumnY } : undefined}
              className="lg:col-span-7"
            >
              <SpotlightCard tiltStrength={4} className="p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <h3
                    className="font-display text-lg font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Key Responsibilities & Production Deliverables
                  </h3>
                  <span
                    className="font-mono-label hidden text-xs sm:inline"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    7 Core Areas
                  </span>
                </div>

                <ul className="space-y-3.5">
                  {EXPERIENCE.responsibilities.map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.04,
                        ease: EASE_OUT_EXPO,
                      }}
                      whileHover={isDesktop ? { x: 4 } : undefined}
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-subtle)',
                      }}
                      className="flex items-start gap-3.5 rounded-xl border p-3.5 transition-colors hover:border-emerald-500/35"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          </div>
      </Scroll3DStage>
    </section>
  );
}
