import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { ARCH_NODES, ATTACK_STAGES } from '../data/reportData';
import { ProvenanceBadge } from './ProvenanceBadge';

export const RansomwareSimulation: React.FC = () => {
  const [stageIdx, setStageIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const stage = ATTACK_STAGES[stageIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStageIdx((prev) => {
        if (prev >= ATTACK_STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setStageIdx(0);
  };

  // Cumulative compromised nodes up to current stage
  const compromisedSet = new Set<string>();
  for (let i = 0; i <= stageIdx; i++) {
    ATTACK_STAGES[i].affectedNodeIds.forEach((id) => compromisedSet.add(id));
  }

  return (
    <section id="scenario" className="py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 mb-1">
            03 · Scenario Simulation (Academic Illustration)
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Ransomware IT→OT Propagation Simulator
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mt-1">
            Structured after the Dec 2015 Ukrainian power-grid attack pattern <ProvenanceBadge tag="[n]" /> (replacing wiper with ransomware + suspected HR double extortion <ProvenanceBadge tag="[SA]" />).
          </p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 text-xs font-mono hover:bg-cyan-500/30 transition"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pause' : stageIdx === ATTACK_STAGES.length - 1 ? 'Replay' : 'Play Sim'}
          </button>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs font-mono hover:border-slate-500 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Interactive Stage Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {ATTACK_STAGES.map((s, idx) => {
          const active = idx === stageIdx;
          const passed = idx < stageIdx;
          return (
            <button
              key={s.id}
              onClick={() => {
                setIsPlaying(false);
                setStageIdx(idx);
              }}
              className={`text-left p-3 rounded-xl border transition-all ${
                active
                  ? 'bg-red-500/15 border-red-400/70 shadow-glow-red'
                  : passed
                  ? 'bg-amber-950/20 border-amber-500/30 text-slate-300'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-600'
              }`}
            >
              <div className="text-[10px] font-mono text-cyan-400">{s.timeLabel}</div>
              <div className="text-xs font-semibold text-white mt-0.5 truncate">{s.simStageName}</div>
              <div className="mt-2 h-1 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    active ? 'w-full bg-red-500' : passed ? 'w-full bg-amber-500' : 'w-0'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Visual Node Grid + Stage Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono border-b border-slate-800 pb-3">
            <span className="text-slate-300">Live Plant Asset State Map</span>
            <span className="text-red-400">
              Impacted Nodes: {compromisedSet.size} / {ARCH_NODES.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ARCH_NODES.map((node) => {
              const isCurrentTarget = stage.affectedNodeIds.includes(node.id);
              const isCompromised = compromisedSet.has(node.id);
              const isDetectionNode = stage.id === 6 && node.id === 'fw2';

              return (
                <motion.div
                  key={node.id}
                  animate={{
                    scale: isCurrentTarget ? 1.02 : 1,
                    borderColor: isDetectionNode
                      ? 'rgba(16, 185, 129, 0.8)'
                      : isCurrentTarget
                      ? 'rgba(239, 68, 68, 0.85)'
                      : isCompromised
                      ? 'rgba(245, 158, 11, 0.5)'
                      : 'rgba(51, 65, 85, 0.6)',
                  }}
                  transition={{ duration: 0.35 }}
                  className={`p-3 rounded-xl border ${
                    isDetectionNode
                      ? 'bg-emerald-950/30'
                      : isCurrentTarget
                      ? 'bg-red-950/35 shadow-glow-red'
                      : isCompromised
                      ? 'bg-amber-950/20'
                      : 'bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">{node.label}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        isDetectionNode
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : isCurrentTarget
                          ? 'bg-red-500/25 text-red-300'
                          : isCompromised
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {isDetectionNode
                        ? 'ALERT FIRED'
                        : isCurrentTarget
                        ? 'ACTIVE TARGET'
                        : isCompromised
                        ? 'AFFECTED'
                        : 'NOMINAL'}
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mt-1">{node.purdue}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Stage Inspector */}
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-5 glass-panel rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-lg bg-red-500/15 border border-red-500/40 text-xs font-mono text-red-300">
              {stage.timeLabel}
            </span>
            <ProvenanceBadge tag={stage.tag} />
          </div>

          <div>
            <h3 className="text-xl font-display font-bold text-white">{stage.simStageName}</h3>
            <p className="text-xs font-mono text-cyan-400 mt-0.5">{stage.pdfStageName}</p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="font-mono text-slate-400 mb-1">Attacker Action</div>
              <p className="text-slate-100 leading-relaxed">{stage.attackerAction}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="font-mono text-slate-400 mb-1">Observable Trace</div>
              <p className="text-cyan-200 leading-relaxed">{stage.observableTrace}</p>
            </div>

            <div
              className={`p-3 rounded-xl border ${
                stage.controlStatus === 'present'
                  ? 'bg-emerald-950/25 border-emerald-500/40'
                  : 'bg-red-950/25 border-red-500/35'
              }`}
            >
              <div className="font-mono flex items-center gap-1.5 mb-1">
                {stage.controlStatus === 'present' ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                )}
                <span className={stage.controlStatus === 'present' ? 'text-emerald-300' : 'text-red-300'}>
                  Control Gap Analysis
                </span>
              </div>
              <p className="text-slate-200 leading-relaxed">{stage.controlNote}</p>
            </div>

            <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30">
              <div className="font-mono text-amber-300 mb-1">Potential Impact</div>
              <p className="text-amber-100 leading-relaxed">{stage.potentialImpact}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
