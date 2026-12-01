import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckSquare, Database, HardDrive } from 'lucide-react';
import { DR_STEPS } from '../data/reportData';
import { ProvenanceBadge } from './ProvenanceBadge';

export const DisasterRecoveryFlow: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState(DR_STEPS[3]); // PLC integrity verification

  return (
    <section id="drp" className="py-16 space-y-8">
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
          07 · Disaster Recovery Plan &amp; 3-2-1-1-0 Architecture (Section 3.4)
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
          Proposed OT In-Place &amp; IT Warm-Site Recovery Flow
        </h2>
        <p className="text-sm text-slate-400 max-w-3xl mt-1">
          Note: This workflow is a <strong className="text-cyan-300">proposed design [GP]</strong>, not an already-executed recovery. A blast furnace cannot move to an alternate site; OT recovers in place using spare hardware, golden images, and approved PLC logic, while MES/ERP fail over to an isolated warm site.
        </p>
      </div>

      {/* Animated Horizontal Recovery Flowchart */}
      <div className="glass-panel rounded-2xl p-5 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-[920px]">
          {DR_STEPS.map((st, idx) => {
            const active = selectedStep.step === st.step;
            return (
              <React.Fragment key={st.step}>
                <motion.button
                  whileHover={{ y: -3 }}
                  onClick={() => setSelectedStep(st)}
                  className={`flex-1 text-left p-3.5 rounded-xl border transition-all ${
                    active
                      ? 'bg-cyan-500/15 border-cyan-400/70 shadow-glow-cyan'
                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="text-[10px] font-mono text-cyan-400">STEP {st.step}</div>
                  <div className="text-xs font-semibold text-white mt-1 leading-snug">
                    {st.title.replace(/^\d+\.\s*/, '')}
                  </div>
                </motion.button>
                {idx < DR_STEPS.length - 1 && (
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                    className="text-cyan-400/70 shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Step Detail + 3-2-1-1-0 Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-xl font-display font-bold text-white">{selectedStep.title}</h3>
            <ProvenanceBadge tag={selectedStep.tag} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="font-mono text-cyan-400 mb-1">Objective</div>
              <p className="text-slate-200 leading-relaxed">{selectedStep.objective}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="font-mono text-cyan-400 mb-1">Responsible Role</div>
              <p className="text-slate-200 leading-relaxed">{selectedStep.responsibleRole}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 sm:col-span-2">
              <div className="font-mono text-blue-300 mb-1">Required Action</div>
              <p className="text-slate-200 leading-relaxed">{selectedStep.requiredAction}</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/35 sm:col-span-2">
              <div className="font-mono text-emerald-300 mb-1 flex items-center gap-1.5">
                <CheckSquare className="w-3.5 h-3.5" /> Acceptance Criteria &amp; Signatories
              </div>
              <p className="text-emerald-100 leading-relaxed">{selectedStep.acceptanceCriteria}</p>
              <p className="text-[11px] font-mono text-emerald-300 mt-1.5">
                Required Signatories: {selectedStep.signatories}
              </p>
            </div>
          </div>
        </div>

        {/* 3-2-1-1-0 Backup Vault Summary */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-display font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              3-2-1-1-0 Backup Architecture
            </h3>
            <ProvenanceBadge tag="[GP]" />
          </div>
          <div className="grid grid-cols-5 gap-2 text-center">
            {[
              { n: '3', t: 'Copies' },
              { n: '2', t: 'Media' },
              { n: '1', t: 'Off-site' },
              { n: '1', t: 'Offline' },
              { n: '0', t: 'Errors' },
            ].map((b) => (
              <div key={b.t} className="p-2.5 rounded-xl bg-slate-900 border border-cyan-500/30">
                <div className="text-lg font-mono font-bold text-cyan-400">{b.n}</div>
                <div className="text-[10px] font-mono text-slate-300">{b.t}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800 flex items-start gap-2">
              <HardDrive className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>PLC Logic:</strong> Removable drive in locked safe away from control room + warm-site copy + SHA-256 hashes (quarterly spare-PLC test load).
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800 flex items-start gap-2">
              <HardDrive className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                <strong>HMI / EWS / SCADA Golden Images:</strong> Weekly &amp; post-change; immutable on-site + offline safe + warm site (quarterly VM boot test).
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800 flex items-start gap-2">
              <HardDrive className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>
                <strong>MES / ERP &amp; Historian:</strong> 4h log shipping / IDMZ batch export; warm-site failover uses independent authentication.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
