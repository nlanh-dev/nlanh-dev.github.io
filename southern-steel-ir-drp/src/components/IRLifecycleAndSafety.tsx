import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Pause, Play, ShieldAlert } from 'lucide-react';
import { IR_PHASES, OT_SAFETY_RULES } from '../data/reportData';
import { ProvenanceBadge } from './ProvenanceBadge';

export const IRLifecycleAndSafety: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [autoCycle, setAutoCycle] = useState(false);

  React.useEffect(() => {
    if (!autoCycle) return;
    const t = setInterval(() => {
      setActiveStep((s) => (s >= 6 ? 1 : s + 1));
    }, 3000);
    return () => clearInterval(t);
  }, [autoCycle]);

  const current = IR_PHASES.find((p) => p.step === activeStep) ?? IR_PHASES[0];

  return (
    <section id="irp" className="py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
            05 · Incident Response Plan (NIST SP 800-61 Rev. 2 Six-Step Presentation)
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            IR Lifecycle &amp; OT “Safety First” Rules
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mt-1">
            SP 800-61 Rev. 2 defines 4 formal phases; presented as 6 steps per Topic 15 brief, with feedback loops to Preparation aligned with Rev. 3 <ProvenanceBadge tag="[n]" />. Every step closes only at a verifiable decision gate <ProvenanceBadge tag="[GP]" />.
          </p>
        </div>

        <button
          onClick={() => setAutoCycle((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-cyan-500/40 text-cyan-200 text-xs font-mono hover:bg-cyan-500/15 transition"
        >
          {autoCycle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {autoCycle ? 'Stop Cycle' : 'Auto-Cycle Phases'}
        </button>
      </div>

      {/* Interactive 6-Phase Process Selector + Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 glass-panel rounded-2xl p-5 space-y-3">
          <div className="text-xs font-mono text-slate-400 mb-2">Select Lifecycle Phase</div>
          {IR_PHASES.map((phase) => {
            const isSelected = phase.step === activeStep;
            return (
              <button
                key={phase.step}
                onClick={() => {
                  setAutoCycle(false);
                  setActiveStep(phase.step);
                }}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-cyan-500/15 border-cyan-400/60 shadow-glow-cyan'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${
                      isSelected ? 'bg-cyan-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {phase.step}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">{phase.name}</div>
                    <div className="text-[11px] font-mono text-cyan-300">{phase.window}</div>
                  </div>
                </div>
                {isSelected && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />}
              </button>
            );
          })}
        </div>

        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono text-cyan-400">STEP {current.step} · {current.window}</span>
              <h3 className="text-2xl font-display font-bold text-white">{current.name}</h3>
            </div>
            <ProvenanceBadge tag={current.tag} />
          </div>

          <div className="text-xs font-mono text-slate-300 bg-slate-900/80 px-3 py-2 rounded-lg border border-slate-800">
            <strong className="text-cyan-400">Lead Authority:</strong> {current.lead}
          </div>

          <div className="space-y-2">
            <div className="text-xs font-mono text-slate-400 uppercase">Mandatory Core Actions</div>
            <ul className="space-y-2">
              {current.coreActivities.map((act, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-emerald-950/25 border border-emerald-500/35">
              <div className="font-mono text-emerald-300 mb-1">Exit Criterion (Decision Gate)</div>
              <p className="text-emerald-100 leading-relaxed">{current.exitCriterion}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-orange-950/25 border border-orange-500/40">
              <div className="font-mono text-orange-300 mb-1">OT-Specific Consideration</div>
              <p className="text-orange-100 leading-relaxed">{current.otConsideration}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-mono text-slate-400">Required Records:</span>
            {current.records.map((r) => (
              <span key={r} className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-[11px] text-slate-200">
                {r}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Six Mandatory OT Safety Rules */}
      <div className="glass-panel rounded-2xl p-5 border-orange-500/40">
        <div className="flex items-center gap-2 text-orange-300 font-display font-bold text-base mb-4">
          <ShieldAlert className="w-5 h-5 text-orange-400" />
          Six Mandatory Safety Rules for OT Control-System Intervention (Section 3.3.5)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {OT_SAFETY_RULES.map((rule, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200 leading-relaxed">
              {rule}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
