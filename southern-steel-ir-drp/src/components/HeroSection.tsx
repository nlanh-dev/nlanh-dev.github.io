import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Activity, ArrowDownRight, Flame, ShieldCheck, Terminal } from 'lucide-react';
import { HERO_METRICS, PROJECT_META } from '../data/reportData';
import { ProvenanceBadge } from './ProvenanceBadge';

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const duration = 1200;
    const isFloat = !Number.isInteger(target);
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = target * eased;
      setVal(isFloat ? Number(current.toFixed(2)) : Math.round(current));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span className="font-mono text-2xl sm:text-3xl font-bold text-white">
      {val} <span className="text-cyan-400 text-lg">{suffix}</span>
    </span>
  );
};

export const HeroSection: React.FC = () => {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, 110]);
  const yContent = useTransform(scrollY, [0, 600], [0, -35]);

  return (
    <section id="overview" className="relative min-h-[92vh] flex items-center pt-20 pb-16 overflow-hidden">
      {/* Parallax Technical Grid + Steel Furnace Glow */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 cyber-grid opacity-80" />
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-blue-600/15 blur-[110px]" />
        <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-cyan-500/10 blur-[100px]" />
        {/* Abstract Steel Plant Silhouette SVG */}
        <svg
          className="absolute bottom-0 right-0 w-full max-w-4xl opacity-15 text-cyan-400"
          viewBox="0 0 900 300"
          fill="none"
          aria-hidden="true"
        >
          <path d="M40 290V170H120V110L170 70V290H40Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M200 290V90H270V45H310V90H350V290H200Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M380 290V150H540V190H670V130H780V290H380Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="290" cy="145" r="24" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="0" y1="290" x2="900" y2="290" stroke="currentColor" strokeWidth="2" />
        </svg>
        {/* Subtle scanning line */}
        <div className="scan-beam absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
      </motion.div>

      <motion.div style={{ y: yContent }} className="relative z-10 w-full space-y-10">
        {/* Status Pills */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-xs font-mono text-blue-300">
            <Terminal className="w-3.5 h-3.5" />
            {PROJECT_META.course} · {PROJECT_META.moduleTopic}
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-xs font-mono text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            NIST SP 800-61 Rev. 2/3 · SP 800-82 Rev. 3 · SP 800-34 Rev. 1
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-400/30 text-xs font-mono text-orange-300">
            <Flame className="w-3.5 h-3.5" />
            1 Blast Furnace · 2 Rolling Lines
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4 max-w-4xl"
        >
          <p className="text-sm sm:text-base font-mono uppercase tracking-[0.22em] text-cyan-400">
            Industrial Cybersecurity &amp; Resilience
          </p>
          <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-white leading-[1.06]">
            {PROJECT_META.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Hypothetical case study of <strong className="text-white">ransomware spreading from Enterprise (IT) to Operational Technology (OT)</strong> combined with suspected blast-furnace PLC tampering — tested against explicit recovery-time objectives and industrial safety rules.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#context"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-sm shadow-glow-blue hover:brightness-110 transition"
          >
            Explore the Project
            <ArrowDownRight className="w-4 h-4" />
          </a>
          <a
            href="#scenario"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-red-500/40 bg-red-500/10 text-red-200 font-semibold text-sm hover:bg-red-500/20 transition"
          >
            <Activity className="w-4 h-4 text-red-400" />
            View Incident Scenario
          </a>
        </motion.div>

        {/* Animated Project Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          {HERO_METRICS.map((m) => (
            <div key={m.label} className="glass-panel rounded-2xl p-4 hover:border-cyan-400/40 transition">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-400">{m.label}</span>
                <ProvenanceBadge tag={m.tag} />
              </div>
              <AnimatedCounter target={m.value} suffix={m.suffix} />
              <p className="text-xs text-slate-400 mt-1.5">{m.sub}</p>
            </div>
          ))}
        </motion.div>

        {/* Team Metadata Strip */}
        <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-300">
          <div>
            <span className="font-mono text-cyan-400">LECTURER:</span> {PROJECT_META.lecturer} ·{' '}
            <span className="font-mono text-slate-400">{PROJECT_META.date}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {PROJECT_META.members.map((mb) => (
              <span key={mb.id} className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-700/70 font-mono">
                {mb.name} <span className="text-cyan-400">({mb.id})</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
