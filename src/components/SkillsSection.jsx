import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  PlugZap,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS } from '../data/resumeData';
import {
  EASE_OUT_EXPO,
  FadeUp,
  Scroll3DStage,
  SectionHeader,
  SpotlightCard,
} from './MotionPrimitives';

const GROUP_ICONS = {
  'Programming Languages': Code2,
  'Frameworks & Backend': Server,
  'AI & RAG Engineering': BrainCircuit,
  'Frontend Engineering': Globe,
  Databases: Database,
  'DevOps & Infrastructure': Terminal,
  'Third-Party Integrations': PlugZap,
  'Developer Tools': Wrench,
};

const ACCENT_CLASSES = {
  emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  violet: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  sky: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSkills =
    selectedCategory === 'all'
      ? SKILLS
      : SKILLS.filter((group) => group.category === selectedCategory);

  return (
    <section id="skills" className="py-11 sm:py-16">
      <Scroll3DStage className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02"
          eyebrow="Technical Stack"
          title="Skills & Engineering Capabilities"
          description="Full-stack versatility across Python/FastAPI, PHP/Laravel, React, RAG pipelines, relational databases, and Linux/Docker deployments."
        />

        <FadeUp className="mb-6 sm:mb-8">
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 backdrop-blur-md"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm"
                  style={{
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl border"
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-strong)',
                      }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        <motion.div
          layout
          className="grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((group) => {
                const Icon = GROUP_ICONS[group.title] || Code2;
                const tone =
                  ACCENT_CLASSES[group.accent] || ACCENT_CLASSES.emerald;

                return (
                  <motion.div
                    key={group.title}
                    layout
                    initial={{ opacity: 0, scale: 0.94, rotateX: 8, y: 16 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, rotateX: -6, y: -10 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    style={{ transformPerspective: 1000 }}
                  >
                    <SpotlightCard tiltStrength={7} className="h-full p-6">
                      <div className="mb-5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${tone}`}
                          >
                            <Icon className="h-4.5 w-4.5" />
                          </span>
                          <h3
                            className="font-display text-base font-bold"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {group.title}
                          </h3>
                        </div>
                        <span
                          className="font-mono-label text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {group.items.length}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <motion.span
                            key={skill}
                            whileHover={{ scale: 1.06, y: -2 }}
                            transition={{
                              type: 'spring',
                              stiffness: 400,
                              damping: 24,
                            }}
                            className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-emerald-500/40"
                            style={{
                              backgroundColor: 'var(--bg-surface-elevated)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
      </Scroll3DStage>
    </section>
  );
}
