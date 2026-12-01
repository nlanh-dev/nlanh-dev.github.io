import React, { useState } from 'react';
import { BIA_ASSETS, BIA_PROCESSES } from '../data/reportData';
import { ProvenanceBadge } from './ProvenanceBadge';

export const BIAOverviewSection: React.FC = () => {
  const [tab, setTab] = useState<'process' | 'asset'>('process');

  return (
    <section id="bia" className="py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
            04 · Two-Level Business Impact Analysis (Tables 19–20)
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Process-Level MTD &amp; Asset-Level RTO / RPO / WRT
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mt-1">
            NIST SP 800-34 assigns MTD to business processes/functions and RTO/RPO to supporting assets <ProvenanceBadge tag="[n]" />. All values are proposed targets requiring process-owner approval <ProvenanceBadge tag="[GP]" />.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => setTab('process')}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono transition ${
              tab === 'process' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40' : 'text-slate-400'
            }`}
          >
            Level 1: Processes (P1–P5, F1–F2)
          </button>
          <button
            onClick={() => setTab('asset')}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono transition ${
              tab === 'asset' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40' : 'text-slate-400'
            }`}
          >
            Level 2: Supporting Assets
          </button>
        </div>
      </div>

      {tab === 'process' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {BIA_PROCESSES.map((p) => (
            <div
              key={p.id}
              className={`glass-panel rounded-2xl p-4 space-y-3 ${
                p.id === 'F1' ? 'border-red-400/50 shadow-glow-red' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-800 text-cyan-300">{p.id}</span>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      p.criticality === 'Life-critical'
                        ? 'bg-red-500/15 border-red-500/40 text-red-300'
                        : p.criticality === 'Essential'
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                        : 'bg-slate-800 border-slate-600 text-slate-300'
                    }`}
                  >
                    {p.criticality}
                  </span>
                  <ProvenanceBadge tag={p.tag} />
                </div>
              </div>
              <h3 className="text-sm font-display font-bold text-white">{p.name}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-mono text-slate-400">MTD:</span>
                <span className={`text-2xl font-mono font-bold ${p.id === 'F1' ? 'text-red-400' : 'text-cyan-400'}`}>
                  {p.mtdHours}h
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{p.consequence}</p>
              <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                <strong className="text-slate-200">Workaround:</strong> {p.workaround}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/90 text-slate-400 font-mono border-b border-slate-800">
                <tr>
                  <th className="p-3.5">Supporting Asset</th>
                  <th className="p-3.5">Function / MTD</th>
                  <th className="p-3.5">RTO</th>
                  <th className="p-3.5">RPO</th>
                  <th className="p-3.5">WRT</th>
                  <th className="p-3.5">RTO+WRT ≤ MTD</th>
                  <th className="p-3.5">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {BIA_ASSETS.map((a) => (
                  <tr key={a.asset} className="hover:bg-slate-900/50 transition">
                    <td className="p-3.5 font-semibold text-white">
                      {a.asset} <ProvenanceBadge tag={a.tag} />
                    </td>
                    <td className="p-3.5 text-slate-300 font-mono">{a.functionRef}</td>
                    <td className="p-3.5 text-cyan-300 font-mono">{a.rtoHours ? `${a.rtoHours}h` : '—'}</td>
                    <td className="p-3.5 text-slate-300">{a.rpo}</td>
                    <td className="p-3.5 text-blue-300 font-mono">{a.wrtHours ? `${a.wrtHours}h` : '—'}</td>
                    <td className="p-3.5 text-emerald-300 font-mono">{a.checkSum}</td>
                    <td className="p-3.5 font-mono text-slate-300">{a.priority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3.5 bg-amber-950/20 border-t border-amber-500/30 text-[11px] text-amber-200">
            *Note: HMIs &amp; EWS were initially paired with F2 (24h), hiding their role in accepting F1 (8h). File server RPO is listed as 2h in Table 20 vs ≤24h in Tables 25 &amp; 40 (flagged for group verification).
          </div>
        </div>
      )}
    </section>
  );
};
