import React from 'react';
import { Award, GraduationCap, Languages, Sparkles } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  LANGUAGES,
  STRENGTHS,
} from '../data/resumeData';
import {
  Scroll3DStage,
  SectionHeader,
  SpotlightCard,
  StaggerCard,
  StaggerGrid,
} from './MotionPrimitives';

export default function EducationSection() {
  return (
    <section id="education" className="py-11 sm:py-16">
      <Scroll3DStage className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="04"
          eyebrow="Background"
          title="Education, Certifications & Strengths"
          description="Strong Computer Science academic foundation paired with Java Full Stack training and multilingual collaboration across teams."
        />

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-12">
            {/* Education Cards */}
            <div className="lg:col-span-7">
              <StaggerGrid className="space-y-4">
                {EDUCATION.map((edu) => (
                  <StaggerCard key={edu.institution}>
                    <SpotlightCard tiltStrength={6} className="p-5 sm:p-6">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-3.5">
                          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                            <GraduationCap className="h-5 w-5" />
                          </span>
                          <div>
                            <span
                              className="font-mono-label text-xs font-semibold"
                              style={{ color: 'var(--accent-primary)' }}
                            >
                              {edu.period}
                            </span>
                            <h3
                              className="font-display mt-1 text-base font-bold leading-snug"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {edu.institution}
                            </h3>
                            <p
                              className="mt-1 text-sm"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {edu.degree}
                            </p>
                          </div>
                        </div>

                        <span
                          className="font-mono-label self-start rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap"
                          style={{
                            backgroundColor: 'var(--bg-surface-elevated)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {edu.score}
                        </span>
                      </div>
                    </SpotlightCard>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            </div>

            {/* Right Column: Certification, Languages & Strengths */}
            <div className="space-y-4 lg:col-span-5">
              {CERTIFICATIONS.map((cert) => (
                <SpotlightCard key={cert.title} tiltStrength={6} className="p-6">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
                      <Award className="h-5 w-5" />
                    </span>
                    <div>
                      <p
                        className="font-mono-label text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--accent-secondary)' }}
                      >
                        Certification
                      </p>
                      <h3
                        className="font-display mt-1 text-base font-bold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {cert.title}
                      </h3>
                      <p
                        className="mt-0.5 text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {cert.issuer} · {cert.duration}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {cert.skills.map((s) => (
                          <span
                            key={s}
                            className="font-mono-label rounded-md px-2 py-1 text-[11px]"
                            style={{
                              backgroundColor: 'var(--bg-surface-elevated)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              ))}

              <SpotlightCard tiltStrength={6} className="p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <Languages className="h-4.5 w-4.5 text-emerald-400" />
                  <h3
                    className="font-display text-base font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Languages Known
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-lg border px-3 py-1.5 text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </SpotlightCard>

              <SpotlightCard tiltStrength={6} className="p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <Sparkles className="h-4.5 w-4.5 text-cyan-400" />
                  <h3
                    className="font-display text-base font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Core Strengths
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {STRENGTHS.map((strength) => (
                    <span
                      key={strength}
                      className="rounded-lg border px-3 py-1.5 text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          </div>
      </Scroll3DStage>
    </section>
  );
}
