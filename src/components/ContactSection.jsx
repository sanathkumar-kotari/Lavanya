import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import {
  FadeUp,
  Scroll3DStage,
  SectionHeader,
  SpotlightCard,
} from './MotionPrimitives';

export default function ContactSection({ onScrollTop }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback not needed; link actions remain available
    }
  };

  const handleComposeEmail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Lavanya,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="pt-11 pb-10 sm:pt-16 sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Scroll3DStage>
          <SectionHeader
            index="05"
            eyebrow="Connect"
            title="Let’s Build Something Scalable"
            description="Open to Software Engineer & AI Engineering roles, backend architecture collaborations, and full-stack product delivery."
          />

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-12">
            {/* Contact Details Cards */}
            <div className="space-y-4 lg:col-span-5">
              <FadeUp>
                <SpotlightCard tiltStrength={6} className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 items-center gap-3.5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p
                          className="font-mono-label text-[11px] uppercase tracking-wider"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Email
                        </p>
                        <p
                          className="truncate text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {PROFILE.email}
                        </p>
                      </div>
                    </a>

                    <button
                      onClick={() => handleCopy(PROFILE.email, 'email')}
                      aria-label="Copy email address"
                      className="no-print flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors hover:border-emerald-500/40"
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </SpotlightCard>
              </FadeUp>

              <FadeUp delay={0.06}>
                <SpotlightCard tiltStrength={6} className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={PROFILE.phoneHref}
                      className="flex items-center gap-3.5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <p
                          className="font-mono-label text-[11px] uppercase tracking-wider"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Phone
                        </p>
                        <p
                          className="text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          +91 {PROFILE.phone}
                        </p>
                      </div>
                    </a>

                    <button
                      onClick={() => handleCopy(PROFILE.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="no-print flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors hover:border-emerald-500/40"
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </SpotlightCard>
              </FadeUp>

              <FadeUp delay={0.12}>
                <SpotlightCard tiltStrength={6} className="p-5">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                        <Linkedin className="h-5 w-5" />
                      </span>
                      <div>
                        <p
                          className="font-mono-label text-[11px] uppercase tracking-wider"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          LinkedIn
                        </p>
                        <p
                          className="text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          venkata-lavanya-mendu
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-sky-400" />
                  </a>
                </SpotlightCard>
              </FadeUp>

              <FadeUp delay={0.18}>
                <SpotlightCard tiltStrength={6} className="p-5">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p
                        className="font-mono-label text-[11px] uppercase tracking-wider"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Location
                      </p>
                      <p
                        className="text-sm font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </FadeUp>
            </div>

            {/* Right: Direct Message Composer */}
            <div className="lg:col-span-7">
              <FadeUp delay={0.1}>
                <SpotlightCard tiltStrength={4} className="p-6 sm:p-8">
                  <h3
                    className="font-display text-lg font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Send a Direct Message
                  </h3>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Compose an email directly to{' '}
                    <span className="font-medium text-emerald-400">
                      {PROFILE.email}
                    </span>
                    .
                  </p>

                  <form onSubmit={handleComposeEmail} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="font-mono-label mb-1.5 block text-xs uppercase tracking-wider"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, name: e.target.value }))
                          }
                          placeholder="Recruiter / Hiring Manager"
                          className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-emerald-400"
                          style={{
                            backgroundColor: 'var(--bg-surface-elevated)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="font-mono-label mb-1.5 block text-xs uppercase tracking-wider"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-emerald-400"
                          style={{
                            backgroundColor: 'var(--bg-surface-elevated)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="font-mono-label mb-1.5 block text-xs uppercase tracking-wider"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, message: e.target.value }))
                        }
                        placeholder="Let's discuss a Software Engineer or AI Engineering opportunity..."
                        className="w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-emerald-400"
                        style={{
                          backgroundColor: 'var(--bg-surface-elevated)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>

                    <motion.button
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-400"
                    >
                      <Send className="h-4 w-4" />
                      Open in Email App
                    </motion.button>
                  </form>
                </SpotlightCard>
              </FadeUp>
            </div>
          </div>
        </Scroll3DStage>

        {/* Clean Footer */}
        <footer
          className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:mt-14 sm:flex-row sm:pt-8"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, Three.js, Framer Motion & Lenis.
          </p>

          <button
            onClick={onScrollTop}
            className="no-print inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors hover:border-emerald-500/40"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}
