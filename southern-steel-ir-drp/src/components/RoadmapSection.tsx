import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ROADMAP_PHASES } from '../data/reportData';
import { ProvenanceBadge } from './ProvenanceBadge';

export const RoadmapSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>('p1');

  return (
    <section id="roadmap" className="py-16 space-y-8">
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
          10 · Twelve-Month Implementation Roadmap (Table 35, Figure 12)
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
          Phased Capability Rollout (Ordered by Hours Saved / Cost)
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl mt-1">
          Governance measures requiring staff time come first, followed by technical controls closing Table 14 gaps, then resilience hardware <ProvenanceBadge tag="[GP]" />.
        </p>
      </div>

      <div className="space-y-4">
        {ROADMAP_PHASES.map((ph) => {
          const isOpen = openId === ph.id;
          const leftPct = (ph.startMonth / 12) * 100;
          const widthPct = ((ph.endMonth - ph.startMonth) / 12) * 100;
          return (
            <div key={ph.id} className="glass-panel rounded-2xl p-5">
              <button
                onClick={() => setOpenId(isOpen ? '' : ph.id)}
                className="w-full text-left flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base font-display font-bold text-white">{ph.phase}</span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                      {ph.timing}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        ph.costBand === 'Low'
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                          : ph.costBand === 'Medium'
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                          : 'bg-red-500/15 border-red-500/40 text-red-300'
                      }`}
                    >
                      Cost Band: {ph.costBand}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Accountable: <span className="text-slate-200">{ph.accountable}</span>
                  </div>
                </div>

                {/* Gantt Progress Bar */}
                <div className="flex items-center gap-3 w-full md:w-72">
                  <div className="flex-1 h-3 rounded-full bg-slate-900 border border-slate-800 relative overflow-hidden">
                    <div
                      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    />
                  </div>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </button>

              {isOpen && (
                <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="font-mono text-cyan-400 mb-2">Key Activities</div>
                    <ul className="space-y-1.5 text-slate-200 list-disc list-inside">
                      {ph.activities.map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <span className="font-mono text-slate-400">Resources: </span>
                      <span className="text-slate-200">{ph.resources}</span>
                    </div>
                    {ph.dependsOn && (
                      <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/30 text-blue-200">
                        <strong className="font-mono">Dependency:</strong> {ph.dependsOn}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {ph.closesGaps.map((g) => (
                        <span key={g} className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-[10px]">
                          Closes: {g}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
