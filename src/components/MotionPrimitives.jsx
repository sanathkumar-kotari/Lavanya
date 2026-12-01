import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export function useMediaQuery(query, defaultValue = false) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return defaultValue;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="no-print fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 shadow-[0_0_12px_rgba(52,211,153,0.55)]"
      style={{ scaleX }}
    />
  );
}

export function FadeUp({
  children,
  delay = 0,
  duration = 0.55,
  y = 20,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function DesktopScroll3DStage({ children, className = '' }) {
  const ref = useRef(null);

  const { scrollYProgress: entryProgress } = useScroll({
    target: ref,
    offset: ['start 98%', 'start 32%'],
  });

  const { scrollYProgress: exitProgress } = useScroll({
    target: ref,
    offset: ['end 32%', 'end -8%'],
  });

  const smoothEntry = useSpring(entryProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });
  const smoothExit = useSpring(exitProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });

  const enterRotateX = useTransform(smoothEntry, [0, 1], [8, 0]);
  const enterScale = useTransform(smoothEntry, [0, 1], [0.93, 1]);
  const enterY = useTransform(smoothEntry, [0, 1], [28, 0]);
  const enterOpacity = useTransform(smoothEntry, [0, 0.55, 1], [0.18, 0.85, 1]);

  const exitRotateX = useTransform(smoothExit, [0, 1], [0, -5]);
  const exitScale = useTransform(smoothExit, [0, 1], [1, 0.95]);
  const exitY = useTransform(smoothExit, [0, 1], [0, -18]);
  const exitOpacity = useTransform(smoothExit, [0, 0.5, 1], [1, 0.82, 0.35]);

  return (
    <div ref={ref} style={{ perspective: '1300px' }} className={className}>
      <motion.div
        style={{
          rotateX: exitRotateX,
          scale: exitScale,
          y: exitY,
          opacity: exitOpacity,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
      >
        <motion.div
          style={{
            rotateX: enterRotateX,
            scale: enterScale,
            y: enterY,
            opacity: enterOpacity,
            transformStyle: 'preserve-3d',
            willChange: 'transform, opacity',
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Desktop: full dual-phase 3D scroll transition stage.
 * Mobile: single lightweight GPU fade+slide so touch scrolling stays locked at 60fps+.
 */
export function Scroll3DStage({ children, className = '' }) {
  const isDesktop = useMediaQuery('(min-width: 768px)', false);

  if (!isDesktop) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.06 }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return <DesktopScroll3DStage className={className}>{children}</DesktopScroll3DStage>;
}

/**
 * Scroll-driven glowing divider sweeping horizontally as the user transitions between pages.
 */
export function SectionTransitionDivider({ label }) {
  const isDesktop = useMediaQuery('(min-width: 768px)', false);

  if (!isDesktop) {
    return (
      <div
        aria-hidden="true"
        className="no-print mx-auto max-w-6xl px-4 py-1 sm:px-6"
      >
        <div className="flex items-center gap-3">
          <div
            className="h-px flex-1 bg-gradient-to-r from-emerald-400/45 via-cyan-400/35 to-transparent"
          />
          {label && (
            <span
              className="font-mono-label text-[10px] tracking-widest uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              {label}
            </span>
          )}
        </div>
      </div>
    );
  }

  return <DesktopSectionTransitionDivider label={label} />;
}

function DesktopSectionTransitionDivider({ label }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'start 30%'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const scaleX = useTransform(smooth, [0, 1], [0.08, 1]);
  const orbX = useTransform(smooth, [0, 1], ['0%', '100%']);
  const opacity = useTransform(smooth, [0, 0.25, 1], [0.2, 0.9, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="no-print mx-auto max-w-6xl px-4 py-1 sm:px-6"
    >
      <div className="relative flex items-center gap-3">
        <div
          className="relative h-px flex-1 overflow-hidden"
          style={{ backgroundColor: 'var(--border-subtle)' }}
        >
          <motion.div
            style={{ scaleX, opacity }}
            className="h-full w-full origin-left bg-gradient-to-r from-emerald-400/60 via-cyan-400/60 to-sky-400/20"
          />
          <motion.div
            style={{ left: orbX, opacity }}
            className="absolute top-1/2 h-2 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/60 blur-[3px]"
          />
        </div>
        {label && (
          <motion.span
            style={{ opacity }}
            className="font-mono-label text-[10px] tracking-widest uppercase"
            aria-hidden="true"
          >
            <span style={{ color: 'var(--text-muted)' }}>{label}</span>
          </motion.span>
        )}
      </div>
    </div>
  );
}

export function StaggerGrid({ children, className = '', stagger = 0.06 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive 3D perspective tilt card on fine-pointer desktops; lightweight flat card on touch devices.
 */
export function SpotlightCard({
  children,
  className = '',
  onClick,
  asButton = false,
  tiltStrength = 7,
}) {
  const canHoverTilt = useMediaQuery(
    '(hover: hover) and (pointer: fine)',
    false
  );
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });

  const mouseXNorm = useMotionValue(0);
  const mouseYNorm = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseYNorm, [-0.5, 0.5], [tiltStrength, -tiltStrength]),
    { stiffness: 260, damping: 24 }
  );
  const rotateY = useSpring(
    useTransform(mouseXNorm, [-0.5, 0.5], [-tiltStrength, tiltStrength]),
    { stiffness: 260, damping: 24 }
  );

  const handleMouseMove = (e) => {
    if (!canHoverTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    mouseXNorm.set(relX / rect.width - 0.5);
    mouseYNorm.set(relY / rect.height - 0.5);
    setMousePos({
      x: relX,
      y: relY,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!canHoverTilt) return;
    mouseXNorm.set(0);
    mouseYNorm.set(0);
    setMousePos((prev) => ({ ...prev, active: false }));
  };

  const handleKeyDown = (e) => {
    if (!asButton || !onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(e);
    }
  };

  if (!canHoverTilt) {
    return (
      <div
        role={asButton ? 'button' : undefined}
        tabIndex={asButton ? 0 : undefined}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
        className={`group relative overflow-hidden rounded-2xl border transition-colors duration-200 ${
          asButton
            ? 'cursor-pointer active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
            : ''
        } ${className}`}
      >
        <div className="relative z-10 h-full">{children}</div>
      </div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      role={asButton ? 'button' : undefined}
      tabIndex={asButton ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className={`group relative overflow-hidden rounded-2xl border transition-colors duration-300 hover:border-emerald-500/35 ${
        asButton
          ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
          : ''
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-500"
        style={{
          opacity: mousePos.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${mousePos.x}px ${mousePos.y}px, var(--spotlight), transparent 65%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 42%, rgba(56,189,248,0.04) 100%)',
        }}
      />
      <div
        className="relative z-10 h-full"
        style={{ transform: 'translateZ(12px)' }}
      >
        {children}
      </div>
    </motion.div>
  );
}

export function SectionHeader({ index, eyebrow, title, description }) {
  return (
    <div className="mb-7 sm:mb-10">
      <FadeUp y={14}>
        <div className="mb-2.5 flex items-center gap-3">
          <span
            className="font-mono-label text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'var(--accent-primary)' }}
          >
            {index}
          </span>
          <span
            className="h-px w-8"
            style={{ backgroundColor: 'var(--border-strong)' }}
          />
          <span
            className="font-mono-label text-xs tracking-widest uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            {eyebrow}
          </span>
        </div>
      </FadeUp>

      <div className="flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between md:gap-4">
        <FadeUp delay={0.05} y={16}>
          <h2
            className="font-display text-2xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h2>
        </FadeUp>
        {description && (
          <FadeUp delay={0.1} y={16} className="max-w-md">
            <p
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              {description}
            </p>
          </FadeUp>
        )}
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.75, delay: 0.1, ease: EASE_OUT_EXPO }}
        className="mt-4 h-px w-full origin-left bg-gradient-to-r from-emerald-500/40 via-cyan-500/25 to-transparent sm:mt-5"
      />
    </div>
  );
}

const RAIL_SECTIONS = [
  { id: 'about', label: 'Overview', code: '00' },
  { id: 'experience', label: 'Experience', code: '01' },
  { id: 'skills', label: 'Skills', code: '02' },
  { id: 'projects', label: 'Projects', code: '03' },
  { id: 'education', label: 'Education', code: '04' },
  { id: 'contact', label: 'Contact', code: '05' },
];

export function SectionScrollRail({ onNavigate }) {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const elements = RAIL_SECTIONS.map(({ id }) =>
      document.getElementById(id)
    ).filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Section scroll rail"
      className="no-print fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {RAIL_SECTIONS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="group flex items-center gap-2.5 py-0.5"
            aria-label={`Jump to ${item.label}`}
          >
            <span
              className={`font-mono-label text-[10px] tracking-wider uppercase transition-all duration-300 ${
                isActive
                  ? 'translate-x-0 opacity-100 text-emerald-400'
                  : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-80'
              }`}
              style={!isActive ? { color: 'var(--text-secondary)' } : undefined}
            >
              {item.code} · {item.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-6 w-2 bg-gradient-to-b from-emerald-400 to-cyan-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]'
                  : 'h-2 w-2 opacity-40 group-hover:scale-125 group-hover:opacity-90'
              }`}
              style={
                !isActive ? { backgroundColor: 'var(--text-muted)' } : undefined
              }
            />
          </button>
        );
      })}
    </aside>
  );
}

const RIBBON_TECH = [
  'Python',
  'FastAPI',
  'PHP',
  'Laravel',
  'React.js',
  'PostgreSQL',
  'MySQL',
  'RAG Pipelines',
  'Embeddings',
  'Vector Retrieval',
  'Docker',
  'Nginx',
  'CI/CD',
  'PhonePe API',
  'Cashfree',
  'WhatsApp API',
  'LiveKit',
  'Google Maps',
];

export function TechMarqueeRibbon() {
  return (
    <div
      aria-hidden="true"
      className="no-print relative overflow-hidden border-y py-3.5 sm:py-4"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
        style={{ willChange: 'transform' }}
        className="flex w-max shrink-0 items-center gap-6 pr-6"
      >
        {[...RIBBON_TECH, ...RIBBON_TECH].map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex items-center gap-6">
            <span
              className="font-mono-label text-xs font-medium tracking-wider uppercase whitespace-nowrap"
              style={{ color: 'var(--text-secondary)' }}
            >
              {tech}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
