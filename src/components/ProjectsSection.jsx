import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Building2,
  Check,
  CreditCard,
  Layers3,
  PhoneCall,
  ServerCog,
  Truck,
  X,
} from 'lucide-react';
import {
  ADDITIONAL_CLIENTS,
  PROJECT_FILTERS,
  PROJECTS,
} from '../data/resumeData';
import {
  EASE_OUT_EXPO,
  FadeUp,
  Scroll3DStage,
  SectionHeader,
  SpotlightCard,
} from './MotionPrimitives';

const PROJECT_ICONS = {
  'ai-book': Bot,
  dialer: PhoneCall,
  'kosta-logistics': Truck,
  webenoid: ServerCog,
  'project-shelter': Building2,
  'admission-svyasa': Layers3,
  pureberry: CreditCard,
};

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="py-11 sm:py-16">
      <Scroll3DStage className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Production Projects & Systems"
          description="End-to-end applications across educational RAG AI, automated call routing, enterprise logistics analytics, donations, and payment gateways."
        />

        <FadeUp className="mb-6 sm:mb-8">
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 backdrop-blur-md"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setFilter(item.id)}
                  className="relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm"
                  style={{
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl border"
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-strong)',
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        <motion.div layout className="grid gap-3.5 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => {
                const Icon = PROJECT_ICONS[project.id] || Layers3;
                const isFeatured = filter === 'all' && index === 0;

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 22, rotateX: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94, rotateX: -6, y: -12 }}
                    transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                    style={{ transformPerspective: 1000 }}
                    className={isFeatured ? 'md:col-span-2' : ''}
                  >
                    <SpotlightCard
                      asButton
                      tiltStrength={isFeatured ? 5 : 7}
                      onClick={() => setSelectedProject(project)}
                      className="h-full w-full p-6 text-left sm:p-7"
                    >
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="mb-5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                                <Icon className="h-5 w-5" />
                              </span>
                              <span
                                className="font-mono-label rounded-lg border px-2.5 py-1 text-[11px] font-medium"
                                style={{
                                  backgroundColor: 'var(--bg-surface-elevated)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--text-secondary)',
                                }}
                              >
                                {project.badge}
                              </span>
                            </div>

                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-emerald-500/40"
                              style={{
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </span>
                          </div>

                          <h3
                            className="font-display text-xl font-bold tracking-tight"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {project.title}
                          </h3>
                          <p
                            className="mt-2 text-sm leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {project.description}
                          </p>
                        </div>

                        <div
                          className="mt-6 flex flex-wrap gap-1.5 border-t pt-4"
                          style={{ borderColor: 'var(--border-subtle)' }}
                        >
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="font-mono-label rounded-md px-2 py-1 text-[11px]"
                              style={{
                                backgroundColor: 'var(--bg-surface-elevated)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

        <FadeUp delay={0.12} className="mt-5 sm:mt-7">
          <div
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-5 py-4 backdrop-blur-md"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Additional client & internal contributions delivered at Town Contacts Technologies:
            </p>
            <div className="flex flex-wrap gap-2">
              {ADDITIONAL_CLIENTS.map((name) => (
                <span
                  key={name}
                  className="font-mono-label rounded-lg border px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--bg-surface-elevated)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </FadeUp>
      </Scroll3DStage>

      {/* 3D Depth Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            style={{ perspective: 1200 }}
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateX: 12, y: 24 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, rotateX: -10, y: 20 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl border p-6 shadow-2xl sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                transformStyle: 'preserve-3d',
              }}
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border transition-colors hover:border-emerald-500/40"
                style={{
                  backgroundColor: 'var(--bg-surface-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <X className="h-4 w-4" />
              </button>

              <span
                className="font-mono-label inline-block rounded-lg border px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'rgba(16, 185, 129, 0.25)',
                  color: 'var(--accent-primary)',
                }}
              >
                {selectedProject.badge}
              </span>

              <h3
                className="font-display mt-4 text-2xl font-bold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {selectedProject.title}
              </h3>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <p
                  className="font-mono-label mb-3 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Key Engineering Highlights
                </p>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="mt-6 border-t pt-5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <p
                  className="font-mono-label mb-2.5 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-label rounded-lg border px-2.5 py-1 text-xs"
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
